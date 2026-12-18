# Freelance Gig Forecaster

A demo that estimates a hiring score from hourly rate, delivery time, portfolio size, and technology stack. A React frontend calls a FastAPI endpoint backed by a scikit-learn gradient boosting pipeline.

The model was trained on **synthetic examples** created by [generate_data.py](backend/generate_data.py). The score illustrates how the pipeline works. It has no measured calibration against real freelance proposals.

[Live frontend](https://freelance-gig-forecaster.vercel.app) · [Hosted API](https://freelance-gig-forecaster.onrender.com)

## Run locally

Use Python 3 and Node.js 22.12 or newer. From the repository root, open a terminal for the API:

```sh
cd backend
python -m pip install -r requirements.txt
python -m uvicorn api:app --reload
```

Use a Python virtual environment for the backend. Create `frontend/.env.local` with `VITE_API_URL=http://127.0.0.1:8000` to use the local API. In a second terminal, from the repository root:

```sh
cd frontend
npm ci
npm run dev
```

Open the URL printed by Vite. Without that variable the frontend uses the hosted API.

## Model and API

The API loads the included `gig_forecaster_model.pkl`. To regenerate it, run `python train_model.py` from [backend](backend). The training script encodes the technology stack, scales numeric inputs, and fits the classifier on the bundled `gig_dataset.csv`. Run `python generate_data.py` first to regenerate the synthetic dataset.

`POST /predict` accepts `hourly_rate`, `delivery_days`, `portfolio_items`, and `tech_stack`. It returns the class and a confidence value. Try requests in the local [OpenAPI UI](http://127.0.0.1:8000/docs).

## Train on a labeled proposal export

The four-input model can be trained on a compatible, authorized CSV export. Use one row per proposal with a final hiring decision. Keep pending and unknown outcomes out of training.

| Columns | Format |
| --- | --- |
| `hourly_rate`, `delivery_days`, `portfolio_items`, `tech_stack` | Inputs available before the hiring decision. Use one currency for all rates. |
| `hired` | 1 for hired, 0 for a resolved proposal that did not result in a hire |
| `project_id`, `submitted_at` | Pseudonymous grouping ID and submission date or timestamp |

```sh
python backend/train_model.py --labeled-export --data /path/to/proposals.csv
```

The evaluation uses later submission dates and excludes any test project from training. The command writes a candidate model separately from the synthetic model served by the demo. Review the holdout metrics and the data's coverage before replacing the served model. This repository has no verified labeled proposal export.
