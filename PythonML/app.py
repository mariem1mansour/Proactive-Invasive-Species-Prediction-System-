from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import numpy as np
from typing import List

print("🚀 Démarrage de l'API FastAPI...")

# Charger le modèle
print("📂 Chargement du modèle...")
try:
    with open('invasion_model.pkl', 'rb') as f:
        model = pickle.load(f)
    print("✅ Modèle chargé avec succès")
except Exception as e:
    print(f"❌ Erreur lors du chargement du modèle: {e}")
    model = None

# Créer l'application FastAPI
app = FastAPI(title="API Prédiction Espèces Invasives")

# Configurer CORS pour permettre les requêtes depuis le frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # En production, spécifier les domaines autorisés
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modèle de données pour la requête
class PredictionRequest(BaseModel):
    temperature: float
    humidity: float
    rainfall: float
    distance_to_water: float
    population_density: float
    agricultural_activity: float

# Modèle de données pour plusieurs prédictions
class BatchPredictionRequest(BaseModel):
    data: List[PredictionRequest]

# Route de test
@app.get("/")
def read_root():
    print("📡 Route / appelée")
    return {
        "message": "API Prédiction Espèces Invasives",
        "status": "online",
        "model_loaded": model is not None
    }

# Route de prédiction unique
@app.post("/predict")
def predict(request: PredictionRequest):
    print(f"📡 Route /predict appelée avec données: {request}")
    
    if model is None:
        print("❌ Modèle non chargé")
        raise HTTPException(status_code=500, detail="Modèle non chargé")
    
    try:
        # Préparer les données
        features = np.array([[
            request.temperature,
            request.humidity,
            request.rainfall,
            request.distance_to_water,
            request.population_density,
            request.agricultural_activity
        ]])
        
        print(f"🔍 Features: {features}")
        
        # Faire la prédiction
        prediction = model.predict(features)[0]
        probability = model.predict_proba(features)[0]
        
        # Probabilité de la classe 1 (envahi)
        invasion_probability = float(probability[1])
        
        print(f"🎯 Prédiction: {prediction}, Probabilité: {invasion_probability:.4f}")
        
        return {
            "prediction": int(prediction),
            "probability": invasion_probability,
            "risk_level": "high" if invasion_probability > 0.7 else "medium" if invasion_probability > 0.4 else "low"
        }
        
    except Exception as e:
        print(f"❌ Erreur lors de la prédiction: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Route de prédiction par batch (plusieurs à la fois)
@app.post("/predict_batch")
def predict_batch(request: BatchPredictionRequest):
    print(f"📡 Route /predict_batch appelée avec {len(request.data)} échantillons")
    
    if model is None:
        print("❌ Modèle non chargé")
        raise HTTPException(status_code=500, detail="Modèle non chargé")
    
    try:
        results = []
        
        for idx, item in enumerate(request.data):
            # Préparer les données
            features = np.array([[
                item.temperature,
                item.humidity,
                item.rainfall,
                item.distance_to_water,
                item.population_density,
                item.agricultural_activity
            ]])
            
            # Faire la prédiction
            prediction = model.predict(features)[0]
            probability = model.predict_proba(features)[0]
            invasion_probability = float(probability[1])
            
            results.append({
                "index": idx,
                "prediction": int(prediction),
                "probability": invasion_probability,
                "risk_level": "high" if invasion_probability > 0.7 else "medium" if invasion_probability > 0.4 else "low"
            })
        
        print(f"✅ {len(results)} prédictions effectuées")
        return {"predictions": results}
        
    except Exception as e:
        print(f"❌ Erreur lors des prédictions: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Route de santé
@app.get("/health")
def health_check():
    print("📡 Route /health appelée")
    return {"status": "healthy", "model_loaded": model is not None}

print("✅ API prête à recevoir des requêtes")
print("📝 Documentation disponible à: http://localhost:8000/docs")