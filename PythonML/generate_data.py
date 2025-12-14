import pandas as pd
import numpy as np
from datetime import datetime

print("🔧 Génération du dataset fictif (géolocalisation Tunisie optimisée)...")

np.random.seed(42)
n_samples = 1000

# Liste des régions avec leurs coordonnées approximatives (lat, lon)
region_centers = {
    "Ariana": (36.8600, 10.1000),
    "Béja": (36.7200, 9.1800),
    "Ben Arous": (36.6500, 10.2000),
    "Bizerte": (37.2700, 9.8700),
    "Gabès": (33.8800, 10.1000),
    "Gafsa": (34.4200, 8.7800),
    "Jendouba": (36.5000, 8.7800),
    "Kairouan": (35.6700, 10.1000),
    "Kasserine": (35.1700, 9.0000),
    "Kébili": (33.7000, 8.9700),
    "Kef": (36.1800, 8.7000),
    "Mahdia": (35.5000, 11.0500),
    "Manouba": (36.7500, 10.0800),
    "Médenine": (33.3500, 10.5000),
    "Monastir": (35.7800, 10.8300),
    "Nabeul": (36.4500, 10.7300),
    "Sfax": (34.7400, 10.7600),
    "Sidi Bouzid": (35.0300, 9.4900),
    "Siliana": (36.0800, 9.3700),
    "Sousse": (35.8200, 10.6400),
    "Tataouine": (32.9300, 10.4500),
    "Tozeur": (33.9200, 8.1300),
    "Tunis": (36.8000, 10.1800),
    "Zaghouan": (36.4000, 10.1400),
}

regions = list(region_centers.keys())
species_list = [
    "Ambrosia artemisiifolia",
    "Lantana camara",
    "Acacia saligna",
    "Eichhornia crassipes",
    "Opuntia ficus-indica",
    "Prosopis juliflora",
    "Carpobrotus edulis",
    "Ailanthus altissima",
    "Ricinus communis",
    "Chromolaena odorata",
    "Solanum elaeagnifolium",
    "Tamarix spp.",
    "Casuarina equisetifolia",
    "Agave americana",
    "Arundo donax",
]

# Tirer les régions
selected_regions = np.random.choice(regions, n_samples)

# Générer latitude/longitude autour du centre de chaque région
latitudes = []
longitudes = []

for region in selected_regions:
    center_lat, center_lon = region_centers[region]
    # Écart max : ±0.3° (~33 km) – adapté à la taille des gouvernorats
    lat = np.random.normal(center_lat, 0.15)  # distribution normale pour plus de réalisme
    lon = np.random.normal(center_lon, 0.15)
    # Clipper pour rester dans les limites de la Tunisie
    lat = np.clip(lat, 30.3, 37.5)
    lon = np.clip(lon, 7.5, 11.5)
    latitudes.append(lat)
    longitudes.append(lon)

# Autres variables environnementales (inchangées)
data = {
    "species": np.random.choice(species_list, n_samples),
    "region": selected_regions,
    "temperature": np.random.uniform(15, 35, n_samples),
    "humidity": np.random.uniform(30, 90, n_samples),
    "rainfall": np.random.uniform(0, 100, n_samples),
    "distance_to_water": np.random.uniform(0, 50, n_samples),
    "population_density": np.random.uniform(10, 5000, n_samples),
    "agricultural_activity": np.random.uniform(0, 1, n_samples),
    "latitude": latitudes,
    "longitude": longitudes,
}

df = pd.DataFrame(data)

# Variable cible
df["invaded"] = (
    (df["temperature"] > 25) * 0.3
    + (df["humidity"] > 60) * 0.3
    + (df["distance_to_water"] < 10) * 0.2
    + (df["agricultural_activity"] > 0.5) * 0.2
    + np.random.uniform(0, 0.3, n_samples)
) > 0.6
df["invaded"] = df["invaded"].astype(int)

# Sauvegarder
df.to_csv("sample_data.csv", index=False)

print(f"✅ Dataset créé: {len(df)} échantillons")
print(f"   - Zones envahies: {df['invaded'].sum()} ({df['invaded'].mean()*100:.1f}%)")
print("\n📊 Aperçu:")
print(df.head())
print("\n💾 Fichier sauvegardé: sample_data.csv")