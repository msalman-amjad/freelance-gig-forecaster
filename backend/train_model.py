import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score
import joblib

df = pd.read_csv('gig_dataset.csv')
x=df[['hourly_rate','delivery_days','portfolio_items','tech_stack']]
y=df['hired']
# 3. Split into training and testing sets (80% train, 20% test)
X_train, X_test, y_train, y_test = train_test_split(x, y, test_size=0.2, random_state=42)

# 4. Define preprocessing for numeric and categorical data
numeric_features = ['hourly_rate', 'delivery_days', 'portfolio_items']
categorical_features = ['tech_stack']


preprocessor=ColumnTransformer(
    transformers=[
        ('num',StandardScaler(),numeric_features),
        ('cat',OneHotEncoder(handle_unknown='ignore'),categorical_features)
    ]
)

# 5. Create a unified pipeline combining preprocessing and the Random Forest model
model_pipeline = Pipeline(steps=[
    ('preprocessor', preprocessor),
    ('classifier',  GradientBoostingClassifier(n_estimators=100, random_state=42))
])

# 6. Train the model
print("Training the Random Forest model...")
model_pipeline.fit(X_train, y_train)

# 7. Evaluate the model
y_pred = model_pipeline.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
print(f"Model Accuracy: {accuracy:.2f} (or {accuracy*100:.2f}%)")

# 8. Save the trained pipeline to a .pkl file
joblib.dump(model_pipeline, 'gig_forecaster_model.pkl')
print("Success! Model saved to backend/gig_forecaster_model.pkl")