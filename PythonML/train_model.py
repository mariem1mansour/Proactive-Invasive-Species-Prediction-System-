import pandas as pd
import numpy as np
from xgboost import XGBClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import pickle

print("🚀 Entraînement du modèle XGBoost...")

# Charger les données
print("📂 Chargement du dataset...")
df = pd.read_csv('./sample_data.csv')
df.columns = df.columns.str.strip()
print(f"✅ Dataset chargé: {len(df)} échantillons")

# Séparer les features (X) et la cible (y)
feature_columns = ['temperature', 'humidity', 'rainfall', 'distance_to_water', 
                   'population_density', 'agricultural_activity']

X = df[feature_columns]
y = df['invaded']

print(f"\n📊 Features utilisées: {feature_columns}")
print(f"🎯 Distribution de la cible:")
print(f"   - Non envahi (0): {(y==0).sum()} ({(y==0).mean()*100:.1f}%)")
print(f"   - Envahi (1): {(y==1).sum()} ({(y==1).mean()*100:.1f}%)")

# Diviser en train/test (80/20)
print("\n🔀 Division des données (80% train, 20% test)...")
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print(f"   - Train: {len(X_train)} échantillons")
print(f"   - Test: {len(X_test)} échantillons")

# Créer et entraîner le modèle
print("\n🤖 Entraînement du modèle XGBoost...")
model = XGBClassifier(
    n_estimators=100,      # Nombre d'arbres
    max_depth=5,           # Profondeur maximale
    learning_rate=0.1,     # Taux d'apprentissage
    random_state=42,
    eval_metric='logloss'
)

model.fit(X_train, y_train)
print("✅ Modèle entraîné!")

# Évaluer le modèle
print("\n📈 Évaluation du modèle...")
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)

print(f"\n🎯 Précision sur le test: {accuracy*100:.2f}%")
print("\n📊 Rapport de classification:")
print(classification_report(y_test, y_pred, 
                          target_names=['Non envahi', 'Envahi']))

# Importance des features
print("\n🔍 Importance des features:")
feature_importance = pd.DataFrame({
    'feature': feature_columns,
    'importance': model.feature_importances_
}).sort_values('importance', ascending=False)

for idx, row in feature_importance.iterrows():
    print(f"   - {row['feature']}: {row['importance']:.4f}")

# Sauvegarder le modèle
print("\n💾 Sauvegarde du modèle...")
with open('invasion_model.pkl', 'wb') as f:
    pickle.dump(model, f)

print("✅ Modèle sauvegardé: invasion_model.pkl")
print("\n🎉 Entraînement terminé avec succès!")