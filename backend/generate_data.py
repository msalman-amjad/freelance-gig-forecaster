import pandas as pd
import numpy as np

# Set seed for reproducibility
np.random.seed(42)

# Number of rows
n_rows = 10000

# 1. Generate random features
tech_stacks = ['React', 'Python', 'Node.js', 'Flutter', 'UI/UX Design', 'Data Science']
stack_choices = np.random.choice(tech_stacks, n_rows)

hourly_rate = np.random.randint(15, 150, n_rows) # Rates between $15 and $150
delivery_days = np.random.randint(1, 30, n_rows) # Delivery between 1 and 30 days
portfolio_items = np.random.randint(0, 25, n_rows) # Portfolio items between 0 and 25

# 2. Create the hidden logic for the target variable (hired)
# A strong profile = more portfolio items, reasonable rate, faster delivery
hidden_score = (portfolio_items * 3.5) - (hourly_rate * 0.3) - (delivery_days * 1.2)

# Add some real-world randomness/noise so the model isn't 100% perfect
hidden_score += np.random.normal(0, 15, n_rows)

# Calculate the median score to ensure a roughly 50/50 split of hired vs not hired
threshold = np.percentile(hidden_score, 50)
hired = (hidden_score > threshold).astype(int)

# 3. Assemble and save the dataset
df = pd.DataFrame({
    'hourly_rate': hourly_rate,
    'delivery_days': delivery_days,
    'portfolio_items': portfolio_items,
    'tech_stack': stack_choices,
    'hired': hired
})

df.to_csv('gig_dataset.csv', index=False)
print(f"Successfully generated gig_dataset.csv with {n_rows} rows!")
