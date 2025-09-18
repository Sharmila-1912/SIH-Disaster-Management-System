# train_model.py
# Simple example to train and save a RandomForest model on synthetic data
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score
import joblib

# -- Replace this with your real dataset loading --
# For demo: create synthetic data with features: rainfall_1h, river_level, humidity, temp
np.random.seed(42)
N = 2000
rainfall_1h = np.random.exponential(scale=5.0, size=N)  # mm
river_level = np.random.normal(loc=5, scale=2, size=N)  # meters (example)
humidity = np.random.uniform(40, 100, size=N)
temp = np.random.uniform(10, 35, size=N)

# Synthetic label: flood occurs when rainfall high AND river_level above threshold, plus randomness
flood_prob = (rainfall_1h > 12).astype(int) * 0.7 + (river_level > 6).astype(int) * 0.6
flood_prob = np.clip(flood_prob, 0, 0.95)
labels = (np.random.rand(N) < flood_prob).astype(int)

# Create DataFrame
df = pd.DataFrame({
    'rainfall_1h': rainfall_1h,
    'river_level': river_level,
    'humidity': humidity,
    'temp': temp,
    'flood': labels
})

# Features and target
X = df[['rainfall_1h', 'river_level', 'humidity', 'temp']]
y = df['flood']

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train RandomForest model
model = RandomForestClassifier(n_estimators=200, random_state=42)
model.fit(X_train, y_train)

# Evaluate model
y_pred = model.predict(X_test)
print('Accuracy:', accuracy_score(y_test, y_pred))
print(classification_report(y_test, y_pred))

# Save model
joblib.dump(model, 'model.pkl')
print('✅ Saved model to model.pkl')
