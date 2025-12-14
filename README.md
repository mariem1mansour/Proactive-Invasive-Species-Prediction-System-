# 🌱 Invasive Watch Tunisia


**Système intelligent de détection, prédiction et signalement des espèces invasives en Tunisie**  
Développé pour l'**Office National de la Protection des Végétaux** (ONPV)

---

## 📌 À propos

**Invasive Watch Tunisia** est une plateforme open-source complète permettant :
- 🔍 **Détection précoce** grâce à l’imagerie satellite (NDVI)
- 🤖 **Prédiction d’invasion** via un modèle de Machine Learning (XGBoost)
- 🗺️ **Cartographie interactive** des zones infestées et à risque
- 👥 **Signalement citoyen** pour impliquer la population
- 📊 **Analyses comparatives** entre les 24 gouvernorats tunisiens

Le système couvre **à la fois les espèces végétales et animales invasives**, avec des données adaptées à chaque écosystème tunisien.

---

## ✨ Fonctionnalités clés

| Fonctionnalité | Technologie | Détails |
|----------------|-------------|--------|
| **Prédiction ML** | Python, XGBoost, FastAPI | Modèle entraîné sur des données environnementales réalistes |
| **Carte interactive** | Leaflet.js, OpenStreetMap | Visualisation en temps réel des risques |
| **Imagerie satellite** | NDVI (Sentinel-2) | Détection précoce de changements végétatifs |
| **Signalement citoyen** | Blazor WebAssembly | Interface pour ajouter de nouvelles observations |
| **Rapports avancés** | jsPDF, Chart.js, ExcelJS | PDF (avec carte statique), Excel, graphiques comparatifs |
| **Base de données** | PostgreSQL + PostGIS | Stockage géospatial optimisé |
| **Backend API** | ASP.NET Core Web API | Architecture moderne et sécurisée |

---

## 🌿 Espèces couvertes (exemples)

### Végétales
- Ambroisie à feuilles d’armoise (*Ambrosia artemisiifolia*)
- Lantana (*Lantana camara*)
- Figuier de Barbarie (*Opuntia ficus-indica*)
- Roseau géant (*Arundo donax*)

### Animales
- Poisson-lion (*Pterois miles*)
- Écrevisse américaine (*Procambarus clarkii*)
- Moustique tigre (*Aedes albopictus*)
- Grenouille taureau (*Lithobates catesbeianus*)

> ✅ **Toutes les 24 régions de la Tunisie** sont prises en charge avec des données géolocalisées réalistes.

---

## 🛠️ Stack technique

- **Frontend** : HTML5, Bootstrap 5, Leaflet.js, Chart.js, jsPDF, ExcelJS
- **Backend .NET** : ASP.NET Core 8, Entity Framework Core, PostgreSQL, PostGIS
- **Machine Learning** : Python, Pandas, Scikit-learn, XGBoost, FastAPI
- **Données** : Imagerie Sentinel-2 (NDVI), dataset synthétique réaliste


---

## 🚀 Installation rapide

```bash
# 1. Cloner le dépôt
git clone https://github.com/votre-username/invasive-watch-tunisia.git
cd invasive-watch-tunisia

# 2. Démarrer l'API Python (ML)
cd PythonML
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app:app --port 8000

# 3. Démarrer le backend .NET
cd ../DotNetAPI/InvasiveSpeciesAPI
dotnet run

# 4. Démarrer le frontend
cd ../../Frontend
npx http-server -p 3000
```

> Accédez à l’application : [http://localhost:3000](http://localhost:3000)


---

## 🤝 Contribution

Ce projet est ouvert aux contributions !  
Que vous soyez développeur, biologiste, ou citoyen engagé, vous pouvez :
- Ajouter de nouvelles espèces invasives
- Améliorer le modèle ML
- Contribuer à la traduction (arabe, français, anglais)
- Proposer des améliorations UX/UI

Voir [`CONTRIBUTING.md`](CONTRIBUTING.md) pour les détails.

---

## 📜 Licence

Ce projet est sous licence **MIT** – voir le fichier [`LICENSE`](LICENSE) pour plus de détails.

---

## 🌍 Projet réalisé dans le cadre Educatif 
**Étudiant(e) en Génie Logiciel – Tunisie**  


---

> 🌱 **Protéger la biodiversité tunisienne, une observation à la fois.**
