"""Train the demo model or evaluate a labeled proposal export."""

import argparse
import json
from pathlib import Path

import joblib
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.metrics import accuracy_score, average_precision_score, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

ROOT = Path(__file__).resolve().parent
NUMERIC = ["hourly_rate", "delivery_days", "portfolio_items"]
FEATURES = [*NUMERIC, "tech_stack"]
TARGET = "hired"


def read_proposals(path, labeled_export):
    columns = [*FEATURES, TARGET]
    if labeled_export:
        columns += ["project_id", "submitted_at"]
    data = pd.read_csv(path, dtype={"project_id": "string"})
    missing = set(columns).difference(data.columns)
    if missing:
        raise ValueError(f"Missing columns: {', '.join(sorted(missing))}")
    data = data[columns].copy()
    for column in NUMERIC + [TARGET]:
        data[column] = pd.to_numeric(data[column], errors="coerce")
    if data[columns].isna().any().any() or not np.isfinite(data[NUMERIC]).all().all():
        raise ValueError("Each proposal must have complete, finite inputs and a resolved outcome.")
    if set(data[TARGET]) != {0, 1}:
        raise ValueError("The hired column must contain both labels: 0 (not hired) and 1 (hired).")
    if (data[NUMERIC] < 0).any().any() or (data["hourly_rate"] <= 0).any():
        raise ValueError("A proposal requires a positive hourly rate and nonnegative counts.")
    data["tech_stack"] = data["tech_stack"].astype(str).str.strip()
    if data["tech_stack"].eq("").any():
        raise ValueError("Each proposal must have a technology category.")
    return data


def split_labeled_export(data):
    data = data.assign(submitted_at=pd.to_datetime(data["submitted_at"], utc=True, errors="raise"))
    data["project_id"] = data["project_id"].str.strip()
    if data["project_id"].eq("").any():
        raise ValueError("Each proposal needs a project ID for a project-separated split.")
    days = sorted(data["submitted_at"].dt.normalize().unique())
    if len(days) < 2:
        raise ValueError("Labeled proposals must cover multiple submission dates.")
    cutoff = days[min(max(int(len(days) * 0.8), 1), len(days) - 1)]
    test = data.loc[data["submitted_at"] >= cutoff]
    train = data.loc[
        (data["submitted_at"] < cutoff) & ~data["project_id"].isin(test["project_id"])
    ]
    if train[TARGET].nunique() != 2 or test[TARGET].nunique() != 2:
        raise ValueError("Both time periods need hired and not-hired proposals from separate projects.")
    return train, test, cutoff


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, default=ROOT / "gig_dataset.csv")
    parser.add_argument("--labeled-export", action="store_true")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    data = read_proposals(args.data, args.labeled_export)
    if args.labeled_export:
        train, test, cutoff = split_labeled_export(data)
        output = args.output or ROOT / "gig_forecaster_candidate.pkl"
    else:
        train, test = train_test_split(data, test_size=0.2, random_state=42, stratify=data[TARGET])
        cutoff = None
        output = args.output or ROOT / "gig_forecaster_model.pkl"

    transformer = ColumnTransformer([
        ("numeric", StandardScaler(), NUMERIC),
        ("category", OneHotEncoder(handle_unknown="ignore"), ["tech_stack"]),
    ])
    model = make_pipeline(transformer, GradientBoostingClassifier(n_estimators=100, random_state=42))
    model.fit(train[FEATURES], train[TARGET])
    scores = model.predict_proba(test[FEATURES])[:, 1]
    metrics = {
        "input": "user-supplied labeled export" if args.labeled_export else "synthetic demo",
        "holdout_start": cutoff.isoformat() if cutoff is not None else None,
        "train_rows": len(train),
        "test_rows": len(test),
        "test_hire_rate": float(test[TARGET].mean()),
        "test_accuracy": accuracy_score(test[TARGET], scores >= 0.5),
        "test_average_precision": average_precision_score(test[TARGET], scores),
        "test_roc_auc": roc_auc_score(test[TARGET], scores),
    }
    joblib.dump(model, output)
    print(json.dumps(metrics, indent=2))


if __name__ == "__main__":
    main()
