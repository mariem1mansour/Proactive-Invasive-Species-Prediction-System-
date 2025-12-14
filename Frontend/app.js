// // Configuration de l'API Backend .NET
// const API_URL = "http://localhost:5017/api";

// // Initialisation de la carte Leaflet
// let map;
// let markersLayer;

// // Variables globales pour stocker les données de l'analyse
// let currentAnalysisData = null;
// let currentSpecies = "";
// let currentRegion = "";

// console.log("🚀 Application démarrée");

// // Base de connaissances des espèces invasives
// const speciesAdvice = {
//   "Ambrosia artemisiifolia": {
//     nomCommun: "Ambroisie à feuilles d'armoise",
//     description:
//       "Plante herbacée annuelle très allergène, originaire d'Amérique du Nord.",
//     risques: [
//       "Allergies respiratoires graves (pollen très allergisant)",
//       "Colonisation rapide des terres agricoles",
//       "Réduction de la biodiversité locale",
//       "Diminution des rendements agricoles",
//     ],
//     conseils: [
//       "Arracher les plants avant la floraison (juillet-août)",
//       "Porter des gants et un masque lors de l'arrachage",
//       "Surveiller les zones perturbées (chantiers, bords de routes)",
//       "Faucher régulièrement les zones infestées",
//       "Éviter le transport de terre contaminée",
//       "Informer la population sur les risques allergiques",
//       "Mettre en place une végétalisation concurrente",
//       "Signaler les nouveaux foyers d'infestation",
//     ],
//     periodeIntervention: "Mai à juillet (avant floraison)",
//     dangerSante: "ÉLEVÉ - Pollen hautement allergène",
//   },
//   "Lantana camara": {
//     nomCommun: "Lantanier",
//     description:
//       "Arbuste ornemental devenu invasif dans les régions tropicales et subtropicales.",
//     risques: [
//       "Toxique pour le bétail et les humains",
//       "Formation de fourrés denses impénétrables",
//       "Étouffement de la végétation native",
//       "Modification des écosystèmes naturels",
//     ],
//     conseils: [
//       "Arracher manuellement les jeunes plants avec les racines",
//       "Couper régulièrement pour épuiser les réserves",
//       "Ne pas composter (risque de propagation)",
//       "Surveiller les zones après intervention",
//       "Replanter avec des espèces natives concurrentes",
//       "Éviter la plantation ornementale",
//       "Contrôler les fruits consommés par les oiseaux",
//       "Intervention précoce cruciale",
//     ],
//     periodeIntervention: "Toute l'année, idéalement avant fructification",
//     dangerSante: "MOYEN - Baies toxiques",
//   },
//   "Acacia saligna": {
//     nomCommun: "Acacia à feuilles de saule",
//     description:
//       "Arbre australien introduit pour fixer les sols, devenu envahissant.",
//     risques: [
//       "Consommation excessive des ressources en eau",
//       "Acidification des sols",
//       "Compétition avec la flore locale",
//       "Augmentation du risque d'incendie",
//       "Modification de la composition du sol",
//     ],
//     conseils: [
//       "Couper les arbres adultes à la base",
//       "Appliquer un herbicide sur les souches fraîches",
//       "Retirer les plantules régulièrement",
//       "Surveiller la banque de graines (viable 50 ans)",
//       "Brûler ou enfouir les résidus végétaux",
//       "Restaurer avec des espèces indigènes",
//       "Contrôler pendant au moins 10 ans",
//       "Éviter les nouvelles plantations",
//     ],
//     periodeIntervention: "Automne et hiver (hors période de floraison)",
//     dangerSante: "FAIBLE - Précautions standards",
//   },
//   "Eichhornia crassipes": {
//     nomCommun: "Jacinthe d'eau",
//     description: "Plante aquatique flottante à croissance extrêmement rapide.",
//     risques: [
//       "Obstruction complète des cours d'eau",
//       "Réduction de l'oxygène dans l'eau (mortalité des poissons)",
//       "Blocage de la navigation",
//       "Perturbation de l'approvisionnement en eau",
//       "Prolifération de moustiques",
//       "Évapotranspiration excessive",
//     ],
//     conseils: [
//       "Enlèvement mécanique régulier des tapis flottants",
//       "Contrôle biologique (charançons spécialisés)",
//       "Séchage complet avant compostage",
//       "Surveillance continue des plans d'eau",
//       "Ne jamais rejeter dans la nature (aquariums)",
//       "Améliorer la circulation de l'eau",
//       "Réduire l'eutrophisation (pollution nutriments)",
//       "Coordination régionale indispensable",
//     ],
//     periodeIntervention: "Toute l'année, interventions fréquentes nécessaires",
//     dangerSante: "FAIBLE - Attention aux glissades",
//   },
// };

// // Fonction d'initialisation de la carte
// function initMap() {
//   console.log("📍 Initialisation de la carte...");

//   // Créer la carte centrée sur la Tunisie
//   map = L.map("map").setView([35.8245, 10.6347], 7);

//   // Ajouter le fond de carte OpenStreetMap
//   L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
//     attribution: "© OpenStreetMap contributors",
//     maxZoom: 18,
//   }).addTo(map);

//   // Créer un layer pour les marqueurs
//   markersLayer = L.layerGroup().addTo(map);

//   console.log("✅ Carte initialisée avec succès");
// }

// // Coordonnées des régions tunisiennes (exemple)
// const regionCoordinates = {
//   Sousse: [35.8245, 10.6347],
//   Tunis: [36.8065, 10.1815],
//   Sfax: [34.7406, 10.7603],
//   Bizerte: [37.2746, 9.8739],
// };

// // Gestion du formulaire
// document.getElementById("searchForm").addEventListener("submit", async (e) => {
//   e.preventDefault();
//   console.log("🔍 Formulaire soumis");

//   const species = document.getElementById("species").value;
//   const region = document.getElementById("region").value;

//   // Stocker les valeurs actuelles
//   currentSpecies = species;
//   currentRegion = region;

//   console.log(`Espèce sélectionnée: ${species}`);
//   console.log(`Région sélectionnée: ${region}`);

//   if (!species || !region) {
//     alert("⚠️ Veuillez sélectionner une espèce et une région");
//     return;
//   }

//   // Afficher le chargement
//   document.getElementById("loading").style.display = "block";

//   try {
//     console.log("📡 Appel API en cours...");

//     // Appel à l'API .NET
//     const response = await fetch(
//       `${API_URL}/MapData/predictions?species=${encodeURIComponent(
//         species
//       )}&region=${encodeURIComponent(region)}`
//     );

//     console.log("📥 Réponse API reçue:", response.status);

//     if (!response.ok) {
//       throw new Error(`Erreur HTTP: ${response.status}`);
//     }

//     const data = await response.json();
//     console.log("✅ Données reçues:", data);

//     // Stocker les données pour le PDF
//     currentAnalysisData = data;

//     // Afficher les données sur la carte
//     displayDataOnMap(data, region);
//   } catch (error) {
//     console.error("❌ Erreur lors de la récupération des données:", error);
//     alert(
//       "❌ Erreur lors de la récupération des données. Vérifiez que l'API est démarrée."
//     );
//   } finally {
//     // Masquer le chargement
//     document.getElementById("loading").style.display = "none";
//   }
// });

// // Afficher les données sur la carte
// function displayDataOnMap(data, region) {
//   console.log("🗺️ Affichage des données sur la carte...");

//   // Effacer les marqueurs précédents
//   markersLayer.clearLayers();

//   // Centrer la carte sur la région
//   if (regionCoordinates[region]) {
//     map.setView(regionCoordinates[region], 10);
//     console.log(`📍 Carte centrée sur ${region}`);
//   }

//   // Afficher les zones infestées (historique 2024)
//   if (data.infestedZones && data.infestedZones.length > 0) {
//     console.log(`🔴 Affichage de ${data.infestedZones.length} zones infestées`);

//     data.infestedZones.forEach((zone, index) => {
//       // Marqueur rouge pour zones infestées
//       const marker = L.circleMarker([zone.latitude, zone.longitude], {
//         color: "#e74c3c",
//         fillColor: "#e74c3c",
//         fillOpacity: 0.7,
//         radius: 8,
//       }).addTo(markersLayer);

//       marker.bindPopup(`
//                 <strong>🔴 Zone Infestée</strong><br>
//                 Lieu: ${zone.location || "Non spécifié"}<br>
//                 Date: ${zone.date || "2024"}
//             `);

//       console.log(
//         `  - Zone ${index + 1}: [${zone.latitude}, ${zone.longitude}]`
//       );
//     });
//   }

//   // Afficher les prédictions à risque élevé (>70%)
//   if (data.highRiskPredictions && data.highRiskPredictions.length > 0) {
//     console.log(
//       `🟠 Affichage de ${data.highRiskPredictions.length} zones à risque élevé`
//     );

//     data.highRiskPredictions.forEach((pred, index) => {
//       // Marqueur orange pour risque élevé
//       const marker = L.circleMarker([pred.latitude, pred.longitude], {
//         color: "#f39c12",
//         fillColor: "#f39c12",
//         fillOpacity: 0.6,
//         radius: 8,
//       }).addTo(markersLayer);

//       marker.bindPopup(`
//                 <strong>🟠 Risque Élevé</strong><br>
//                 Probabilité: ${(pred.probability * 100).toFixed(1)}%<br>
//                 Prévision: 2025
//             `);

//       console.log(
//         `  - Prédiction ${index + 1}: [${pred.latitude}, ${
//           pred.longitude
//         }] - ${(pred.probability * 100).toFixed(1)}%`
//       );
//     });
//   }

//   console.log("✅ Données affichées sur la carte");
// }

// // Génération du rapport PDF amélioré
// document.getElementById("downloadPDF").addEventListener("click", () => {
//   console.log("📄 Génération du PDF amélioré...");

//   if (!currentSpecies || !currentRegion || !currentAnalysisData) {
//     alert("⚠️ Veuillez d'abord effectuer une analyse");
//     return;
//   }

//   try {
//     const { jsPDF } = window.jspdf;
//     const doc = new jsPDF();

//     let yPosition = 20;
//     const pageHeight = 280;
//     const margin = 20;
//     const lineHeight = 7;

//     // ========== PAGE 1: EN-TÊTE ET INFORMATIONS GÉNÉRALES ==========

//     // Titre principal
//     doc.setFontSize(20);
//     doc.setTextColor(39, 174, 96);
//     doc.text("Rapport d'Analyse", margin, yPosition);
//     yPosition += 10;
//     doc.text("Espèces Invasives", margin, yPosition);
//     yPosition += 5;

//     // Ligne de séparation
//     doc.setDrawColor(39, 174, 96);
//     doc.setLineWidth(0.5);
//     doc.line(margin, yPosition, 190, yPosition);
//     yPosition += 10;

//     // Informations de base
//     doc.setFontSize(11);
//     doc.setTextColor(0, 0, 0);
//     doc.text(
//       `Date du rapport: ${new Date().toLocaleDateString("fr-FR", {
//         year: "numeric",
//         month: "long",
//         day: "numeric",
//       })}`,
//       margin,
//       yPosition
//     );
//     yPosition += lineHeight;

//     doc.text(
//       `Heure: ${new Date().toLocaleTimeString("fr-FR")}`,
//       margin,
//       yPosition
//     );
//     yPosition += lineHeight;

//     doc.setFontSize(12);
//     doc.setFont(undefined, "bold");
//     doc.text(`Espèce analysée: ${currentSpecies}`, margin, yPosition);
//     yPosition += lineHeight;

//     const advice = speciesAdvice[currentSpecies];
//     if (advice) {
//       doc.setFont(undefined, "italic");
//       doc.setFontSize(10);
//       doc.text(`(${advice.nomCommun})`, margin + 5, yPosition);
//       yPosition += lineHeight;
//     }

//     doc.setFont(undefined, "bold");
//     doc.setFontSize(12);
//     doc.text(`Région: ${currentRegion}`, margin, yPosition);
//     yPosition += lineHeight + 3;

//     // Description de l'espèce
//     if (advice) {
//       doc.setFont(undefined, "bold");
//       doc.setFontSize(13);
//       doc.setTextColor(39, 174, 96);
//       doc.text("Description de l'espèce", margin, yPosition);
//       yPosition += lineHeight;

//       doc.setFont(undefined, "normal");
//       doc.setFontSize(10);
//       doc.setTextColor(0, 0, 0);
//       const descLines = doc.splitTextToSize(advice.description, 170);
//       descLines.forEach((line) => {
//         doc.text(line, margin, yPosition);
//         yPosition += lineHeight - 1;
//       });
//       yPosition += 3;

//       // Niveau de danger
//       doc.setFont(undefined, "bold");
//       doc.setFontSize(11);
//       if (advice.dangerSante.includes("ÉLEVÉ")) {
//         doc.setTextColor(231, 76, 60);
//       } else if (advice.dangerSante.includes("MOYEN")) {
//         doc.setTextColor(243, 156, 18);
//       } else {
//         doc.setTextColor(52, 152, 219);
//       }
//       doc.text(`⚠️ Danger santé: ${advice.dangerSante}`, margin, yPosition);
//       yPosition += lineHeight + 3;
//     }

//     // Résumé de l'analyse
//     doc.setFont(undefined, "bold");
//     doc.setFontSize(13);
//     doc.setTextColor(39, 174, 96);
//     doc.text("Résumé de l'analyse", margin, yPosition);
//     yPosition += lineHeight;

//     doc.setFont(undefined, "normal");
//     doc.setFontSize(10);
//     doc.setTextColor(0, 0, 0);

//     const infestedCount = currentAnalysisData.infestedZones?.length || 0;
//     const highRiskCount = currentAnalysisData.highRiskPredictions?.length || 0;

//     doc.text(
//       `🔴 Zones actuellement infestées: ${infestedCount}`,
//       margin + 5,
//       yPosition
//     );
//     yPosition += lineHeight;
//     doc.text(
//       `🟠 Zones à risque élevé (>70%): ${highRiskCount}`,
//       margin + 5,
//       yPosition
//     );
//     yPosition += lineHeight;
//     doc.text(`📅 Prévisions: Année 2025`, margin + 5, yPosition);
//     yPosition += lineHeight + 5;

//     // ========== TABLEAU DES PRÉDICTIONS ==========

//     if (highRiskCount > 0) {
//       doc.setFont(undefined, "bold");
//       doc.setFontSize(13);
//       doc.setTextColor(39, 174, 96);
//       doc.text("Détails des zones à risque élevé", margin, yPosition);
//       yPosition += lineHeight + 2;

//       // En-têtes du tableau
//       doc.setFillColor(39, 174, 96);
//       doc.rect(margin, yPosition, 170, 8, "F");

//       doc.setTextColor(255, 255, 255);
//       doc.setFont(undefined, "bold");
//       doc.setFontSize(9);
//       doc.text("N°", margin + 2, yPosition + 6);
//       doc.text("Latitude", margin + 15, yPosition + 6);
//       doc.text("Longitude", margin + 50, yPosition + 6);
//       doc.text("Probabilité", margin + 90, yPosition + 6);
//       doc.text("Niveau de risque", margin + 130, yPosition + 6);
//       yPosition += 8;

//       // Lignes du tableau
//       doc.setFont(undefined, "normal");
//       doc.setTextColor(0, 0, 0);
//       doc.setFontSize(8);

//       currentAnalysisData.highRiskPredictions.forEach((pred, index) => {
//         // Vérifier si on a besoin d'une nouvelle page
//         if (yPosition > pageHeight - 20) {
//           doc.addPage();
//           yPosition = margin;
//         }

//         // Alterner les couleurs de fond
//         if (index % 2 === 0) {
//           doc.setFillColor(245, 245, 245);
//           doc.rect(margin, yPosition, 170, 7, "F");
//         }

//         const probability = (pred.probability * 100).toFixed(1);
//         let riskText = "";
//         let riskColor = [0, 0, 0];

//         if (pred.probability > 0.85) {
//           riskText = "Très élevé";
//           riskColor = [192, 57, 43];
//         } else if (pred.probability > 0.75) {
//           riskText = "Élevé";
//           riskColor = [231, 76, 60];
//         } else {
//           riskText = "Modéré-Élevé";
//           riskColor = [243, 156, 18];
//         }

//         doc.setTextColor(0, 0, 0);
//         doc.text(`${index + 1}`, margin + 2, yPosition + 5);
//         doc.text(pred.latitude.toFixed(4), margin + 15, yPosition + 5);
//         doc.text(pred.longitude.toFixed(4), margin + 50, yPosition + 5);
//         doc.text(`${probability}%`, margin + 90, yPosition + 5);

//         doc.setTextColor(riskColor[0], riskColor[1], riskColor[2]);
//         doc.setFont(undefined, "bold");
//         doc.text(riskText, margin + 130, yPosition + 5);
//         doc.setFont(undefined, "normal");

//         yPosition += 7;
//       });

//       yPosition += 5;
//     }

//     // ========== NOUVELLE PAGE: RISQUES ET CONSEILS ==========

//     doc.addPage();
//     yPosition = margin;

//     if (advice) {
//       // Risques associés
//       doc.setFont(undefined, "bold");
//       doc.setFontSize(14);
//       doc.setTextColor(231, 76, 60);
//       doc.text("⚠️ Risques associés à cette espèce", margin, yPosition);
//       yPosition += lineHeight + 3;

//       doc.setFont(undefined, "normal");
//       doc.setFontSize(10);
//       doc.setTextColor(0, 0, 0);

//       advice.risques.forEach((risque, index) => {
//         const bulletLines = doc.splitTextToSize(`• ${risque}`, 165);
//         bulletLines.forEach((line) => {
//           if (yPosition > pageHeight - 20) {
//             doc.addPage();
//             yPosition = margin;
//           }
//           doc.text(line, margin + 5, yPosition);
//           yPosition += lineHeight - 1;
//         });
//       });
//       yPosition += 5;

//       // Période d'intervention
//       doc.setFont(undefined, "bold");
//       doc.setFontSize(11);
//       doc.setTextColor(52, 152, 219);
//       doc.text(
//         `📅 Période d'intervention optimale: ${advice.periodeIntervention}`,
//         margin,
//         yPosition
//       );
//       yPosition += lineHeight + 5;

//       // Conseils de gestion
//       doc.setFont(undefined, "bold");
//       doc.setFontSize(14);
//       doc.setTextColor(39, 174, 96);
//       doc.text("✓ Conseils de gestion et de prévention", margin, yPosition);
//       yPosition += lineHeight + 3;

//       doc.setFont(undefined, "normal");
//       doc.setFontSize(10);
//       doc.setTextColor(0, 0, 0);

//       advice.conseils.forEach((conseil, index) => {
//         if (yPosition > pageHeight - 20) {
//           doc.addPage();
//           yPosition = margin;
//         }

//         const conseilLines = doc.splitTextToSize(
//           `${index + 1}. ${conseil}`,
//           165
//         );
//         conseilLines.forEach((line) => {
//           doc.text(line, margin + 5, yPosition);
//           yPosition += lineHeight - 1;
//         });
//         yPosition += 2;
//       });
//     }

//     // ========== RECOMMANDATIONS GÉNÉRALES ==========

//     if (yPosition > pageHeight - 60) {
//       doc.addPage();
//       yPosition = margin;
//     } else {
//       yPosition += 5;
//     }

//     doc.setFont(undefined, "bold");
//     doc.setFontSize(13);
//     doc.setTextColor(39, 174, 96);
//     doc.text("Recommandations générales", margin, yPosition);
//     yPosition += lineHeight + 2;

//     doc.setFont(undefined, "normal");
//     doc.setFontSize(10);
//     doc.setTextColor(0, 0, 0);

//     const generalRecommendations = [
//       "Mettre en place une surveillance continue des zones identifiées",
//       "Former les agents locaux à l'identification de l'espèce",
//       "Coordonner les actions avec les autorités régionales",
//       "Documenter photographiquement les interventions",
//       "Tenir un registre des zones traitées",
//       "Prévoir des interventions de suivi régulières",
//       "Sensibiliser la population locale",
//       "Mettre en place des barrières préventives si possible",
//     ];

//     generalRecommendations.forEach((rec) => {
//       const recLines = doc.splitTextToSize(`• ${rec}`, 165);
//       recLines.forEach((line) => {
//         doc.text(line, margin + 5, yPosition);
//         yPosition += lineHeight - 1;
//       });
//     });

//     // ========== PIED DE PAGE (sur toutes les pages) ==========

//     const totalPages = doc.internal.pages.length - 1; // -1 car la première page est vide

//     for (let i = 1; i <= totalPages; i++) {
//       doc.setPage(i);

//       // Ligne de séparation en bas
//       doc.setDrawColor(200, 200, 200);
//       doc.setLineWidth(0.5);
//       doc.line(margin, 275, 190, 275);

//       // Texte du pied de page
//       doc.setFontSize(8);
//       doc.setTextColor(128, 128, 128);
//       doc.setFont(undefined, "italic");
//       doc.text("Office National de la Protection des Végétaux", margin, 282);
//       doc.text(`Page ${i}/${totalPages}`, 180, 282);

//       // Date de génération
//       doc.text(
//         `Généré le ${new Date().toLocaleDateString("fr-FR")}`,
//         105,
//         282,
//         { align: "center" }
//       );
//     }

//     // Sauvegarder le PDF
//     const fileName = `rapport_${currentSpecies.replace(
//       /\s+/g,
//       "_"
//     )}_${currentRegion}_${Date.now()}.pdf`;
//     doc.save(fileName);

//     console.log("✅ PDF généré avec succès:", fileName);
//   } catch (error) {
//     console.error("❌ Erreur lors de la génération du PDF:", error);
//     alert("❌ Erreur lors de la génération du PDF: " + error.message);
//   }
// });

// // Initialiser la carte au chargement de la page
// window.addEventListener("load", () => {
//   console.log("🌐 Page chargée, initialisation...");
//   initMap();
// });

// Configuration de l'API Backend .NET
const API_URL = "http://localhost:5017/api";

// Initialisation de la carte Leaflet
let map;
let markersLayer;

// Variables globales pour stocker les données de l'analyse
let currentAnalysisData = null;
let currentSpecies = "";
let currentRegion = "";

// Variables pour les graphiques
let riskDistributionChart = null;
let probabilityChart = null;

console.log("🚀 Application démarrée");

// ========== BASE DE DONNÉES DES ESPÈCES ==========

const speciesDatabase = {
  // ========== PLANTES INVASIVES ==========
  "Ambrosia artemisiifolia": {
    type: "plante",
    nomCommun: "Ambroisie à feuilles d'armoise",
    nomArabe: "العبيثران الشيحي",
    famille: "Asteraceae",
    origine: "Amérique du Nord",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Ambrosia_artemisiifolia_flowering.jpg/300px-Ambrosia_artemisiifolia_flowering.jpg",
    description:
      "Plante herbacée annuelle très allergène pouvant atteindre 1,5 m de hauteur. Feuilles profondément découpées, fleurs verdâtres en épis.",
    risques: [
      "Allergies respiratoires graves (rhinite, asthme)",
      "Pollen extrêmement allergisant (5 grains/m³ suffisent)",
      "Colonisation rapide des terres agricoles abandonnées",
      "Réduction significative de la biodiversité locale",
      "Diminution des rendements agricoles jusqu'à 30%",
      "Coûts sanitaires élevés pour les systèmes de santé",
    ],
    conseils: [
      "Arracher les plants avant la floraison (juillet-août) avec les racines",
      "Porter des gants, lunettes et masque FFP2 lors des interventions",
      "Intervenir après une pluie quand le sol est humide",
      "Surveiller particulièrement les zones perturbées (chantiers, bords de routes)",
      "Faucher régulièrement avant floraison (minimum 3 fois/an)",
      "Ne jamais laisser fleurir ou grainer (pollen viable 10 ans)",
      "Éviter absolument le transport de terre contaminée",
      "Informer la population sur les risques allergiques",
      "Mettre en place une végétalisation dense et concurrente",
      "Signaler immédiatement les nouveaux foyers d'infestation",
      "Brûler ou enfouir profondément les plants arrachés",
      "Surveiller les zones traitées pendant 5 ans minimum",
    ],
    periodeIntervention: "Mai à juillet (avant floraison)",
    dangerSante: "TRÈS ÉLEVÉ - Pollen hautement allergène",
    statutLegal: "Espèce à déclaration obligatoire en Tunisie",
  },

  "Lantana camara": {
    type: "plante",
    nomCommun: "Lantanier",
    nomArabe: "لنتانا كمارا",
    famille: "Verbenaceae",
    origine: "Amérique centrale et du Sud",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Lantana_camara_flower.jpg/300px-Lantana_camara_flower.jpg",
    description:
      "Arbuste ornemental à fleurs multicolores pouvant atteindre 2-3 m. Tiges épineuses, feuilles rugueuses, fruits toxiques noir-bleuâtre.",
    risques: [
      "Toxique pour le bétail (hépatotoxique) et les humains",
      "Formation de fourrés denses et impénétrables",
      "Étouffement complet de la végétation native",
      "Modification profonde des écosystèmes naturels",
      "Réduction de la valeur fourragère des pâturages",
      "Augmentation des risques d'incendie",
    ],
    conseils: [
      "Arracher manuellement les jeunes plants avec toutes les racines",
      "Couper régulièrement pour épuiser les réserves racinaires",
      "Ne jamais composter (risque de propagation par graines)",
      "Surveiller les zones pendant 3-5 ans après intervention",
      "Replanter immédiatement avec espèces natives concurrentes",
      "Éviter absolument la plantation ornementale",
      "Contrôler les fruits consommés et dispersés par les oiseaux",
      "Intervention précoce cruciale (plus facile sur jeunes plants)",
      "Éliminer les souches pour éviter les rejets",
      "Sensibiliser sur les dangers de cette plante ornementale",
    ],
    periodeIntervention:
      "Toute l'année, idéalement avant fructification (mai-octobre)",
    dangerSante: "MOYEN - Baies toxiques, manipulation avec gants",
    statutLegal: "Espèce interdite de plantation",
  },

  "Acacia saligna": {
    type: "plante",
    nomCommun: "Acacia à feuilles de saule",
    nomArabe: "السنط الصفصافي",
    famille: "Fabaceae",
    origine: "Australie occidentale",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Acacia_saligna_flowers.jpg/300px-Acacia_saligna_flowers.jpg",
    description:
      "Arbre ou arbuste de 3-8 m, fleurs jaunes en pompons, feuilles allongées (phyllodes). Introduit pour fixation des dunes.",
    risques: [
      "Consommation excessive des ressources en eau (nappes phréatiques)",
      "Acidification progressive des sols",
      "Compétition agressive avec la flore locale",
      "Augmentation significative du risque d'incendie",
      "Modification de la composition chimique du sol",
      "Formation de peuplements monospécifiques denses",
    ],
    conseils: [
      "Couper les arbres adultes à la base (décembre-mars)",
      "Appliquer herbicide immédiatement sur souches fraîches",
      "Retirer manuellement les plantules pendant 10 ans",
      "Surveiller la banque de graines (viables 50 ans dans le sol)",
      "Brûler ou enfouir profondément les résidus végétaux",
      "Restaurer avec espèces indigènes méditerranéennes",
      "Contrôler régulièrement pendant minimum 10 ans",
      "Éviter toute nouvelle plantation (même fixation de dunes)",
      "Écorcer les arbres si coupe impossible",
      "Coordination régionale indispensable",
    ],
    periodeIntervention: "Automne et hiver (novembre-mars, hors floraison)",
    dangerSante: "FAIBLE - Précautions standards de coupe",
    statutLegal: "Plantation contrôlée",
  },

  "Eichhornia crassipes": {
    type: "plante",
    nomCommun: "Jacinthe d'eau",
    nomArabe: "ياسنت الماء",
    famille: "Pontederiaceae",
    origine: "Amazonie (Amérique du Sud)",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Water_hyacinth.jpg/300px-Water_hyacinth.jpg",
    description:
      "Plante aquatique flottante à fleurs violettes. Feuilles avec pétioles gonflés (flotteurs). Croissance extrêmement rapide (doublement en 2 semaines).",
    risques: [
      "Obstruction complète des cours d'eau et barrages",
      "Réduction drastique de l'oxygène dissous (mortalité poissons)",
      "Blocage total de la navigation et de la pêche",
      "Perturbation de l'approvisionnement en eau potable",
      "Prolifération massive de moustiques vecteurs de maladies",
      "Évapotranspiration excessive (perte d'eau importante)",
      "Coûts de gestion très élevés",
    ],
    conseils: [
      "Enlèvement mécanique régulier et systématique des tapis",
      "Contrôle biologique avec charançons spécialisés (Neochetina)",
      "Séchage complet au soleil avant compostage (2-3 semaines)",
      "Surveillance continue de tous les plans d'eau",
      "Ne JAMAIS rejeter dans la nature (aquariums, bassins)",
      "Améliorer la circulation de l'eau (courant défavorable)",
      "Réduire l'eutrophisation (contrôle pollution nutriments)",
      "Coordination régionale et internationale indispensable",
      "Barrières flottantes pour contenir l'expansion",
      "Intervention précoce cruciale (contrôle impossible si étendu)",
    ],
    periodeIntervention:
      "Toute l'année, interventions fréquentes (hebdomadaires si forte infestation)",
    dangerSante: "FAIBLE - Attention aux glissades et noyade",
    statutLegal: "Espèce interdite de détention et commerce",
  },

  "Opuntia ficus-indica": {
    type: "plante",
    nomCommun: "Figuier de Barbarie",
    nomArabe: "الصبار الشوكي",
    famille: "Cactaceae",
    origine: "Mexique",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Opuntia_ficus-indica_0001.JPG/300px-Opuntia_ficus-indica_0001.JPG",
    description:
      "Cactus formant des buissons denses, raquettes épineuses, fleurs jaunes, fruits comestibles. Très résistant à la sécheresse.",
    risques: [
      "Colonisation massive des zones arides et semi-arides",
      "Barrières impénétrables bloquant accès pâturages",
      "Blessures graves aux animaux et humains (épines)",
      "Réduction de la biodiversité locale",
      "Modification de l'équilibre hydrique du sol",
      "Difficultés de gestion des terres agricoles",
    ],
    conseils: [
      "Destruction mécanique avec enfouissement profond",
      "Application d'herbicide spécifique sur raquettes coupées",
      "Contrôle biologique possible (cochenille Dactylopius)",
      "Brûlage contrôlé dans certaines conditions",
      "Surveillance pendant 5 ans (rejets à partir de fragments)",
      "Valorisation possible (fourrage après traitement, fruits)",
      "Éviter la dissémination par animaux et machines",
      "Porter équipement de protection intégral",
    ],
    periodeIntervention: "Printemps et automne (mars-mai, septembre-novembre)",
    dangerSante: "MOYEN - Épines très dangereuses",
    statutLegal: "Contrôle requis dans certaines zones",
  },

  "Carpobrotus edulis": {
    type: "plante",
    nomCommun: "Griffe de sorcière",
    nomArabe: "مخلب الساحرة",
    famille: "Aizoaceae",
    origine: "Afrique du Sud",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Carpobrotus_edulis.jpg/300px-Carpobrotus_edulis.jpg",
    description:
      "Plante succulente rampante formant des tapis denses. Feuilles charnues triangulaires, grandes fleurs roses/jaunes. Utilisée en stabilisation dunaire.",
    risques: [
      "Colonisation rapide des zones côtières et dunaires",
      "Étouffement complet de la végétation dunaire native",
      "Modification de la composition du sol (salinisation)",
      "Réduction drastique de la biodiversité côtière",
      "Érosion accrue par destruction des plantes dunaires",
      "Hybridation avec espèces natives",
    ],
    conseils: [
      "Arrachage manuel complet avec racines et stolons",
      "Intervention précoce avant étalement (1-2 m²)",
      "Ne laisser aucun fragment (bouturage très facile)",
      "Élimination par incinération ou enfouissement profond",
      "Restauration immédiate avec espèces dunaires natives",
      "Surveillance intensive pendant 3 ans minimum",
      "Sensibilisation contre plantation ornementale côtière",
      "Coordination avec autorités de gestion du littoral",
    ],
    periodeIntervention: "Automne et printemps (octobre-novembre, mars-avril)",
    dangerSante: "FAIBLE - Sève peut irriter la peau",
    statutLegal: "Espèce interdite de plantation sur le littoral",
  },

  // ========== ANIMAUX INVASIFS ==========

  "Procambarus clarkii": {
    type: "animal",
    nomCommun: "Écrevisse rouge de Louisiane",
    nomArabe: "جراد البحر الأحمر",
    famille: "Cambaridae",
    classe: "Crustacés",
    origine: "Sud des États-Unis et Mexique",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Procambarus_clarkii.jpg/300px-Procambarus_clarkii.jpg",
    description:
      "Écrevisse robuste de 10-12 cm, rouge vif, pinces puissantes. Très prolifique (200-500 œufs/femelle). Creuse des terriers dans berges.",
    risques: [
      "Prédation massive sur amphibiens, poissons et invertébrés",
      "Destruction de la végétation aquatique",
      "Transmission de maladies mortelles aux écrevisses natives (aphanomycose)",
      "Déstabilisation des berges par creusement de terriers",
      "Dégâts importants dans rizières et cultures aquatiques",
      "Compétition alimentaire avec espèces natives",
      "Perturbation de l'équilibre des écosystèmes aquatiques",
    ],
    conseils: [
      "Piégeage intensif avec nasses appâtées (toute l'année)",
      "Ne JAMAIS relâcher d'écrevisses capturées ailleurs",
      "Interdire strictement l'introduction dans nouveaux plans d'eau",
      "Valorisation possible (consommation après cuisson)",
      "Surveillance des points d'eau isolés",
      "Assèchement temporaire des mares si possible",
      "Sensibilisation des pêcheurs (vecteurs principaux)",
      "Élimination des terriers dans les berges",
      "Barrières physiques dans canaux d'irrigation",
      "Ne jamais utiliser comme appât vivant",
      "Signaler immédiatement toute nouvelle population",
      "Coordination avec fédérations de pêche",
    ],
    periodeIntervention:
      "Toute l'année, intensification mars-octobre (période active)",
    dangerSante: "FAIBLE - Pincements possibles, cuire avant consommation",
    statutLegal: "Espèce interdite d'introduction et de transport vivant",
  },

  "Trachemys scripta": {
    type: "animal",
    nomCommun: "Tortue de Floride (Trachémyde écrite)",
    nomArabe: "السلحفاة الفلوريدية",
    famille: "Emydidae",
    classe: "Reptiles",
    origine: "Sud-est des États-Unis",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Trachemys_scripta_elegans.jpg/300px-Trachemys_scripta_elegans.jpg",
    description:
      "Tortue aquatique de 15-30 cm, taches rouges/jaunes sur tête. Vendue massivement comme animal de compagnie puis abandonnée.",
    risques: [
      "Compétition agressive avec tortues natives pour nourriture et sites de ponte",
      "Transmission de parasites et maladies aux espèces natives",
      "Prédation sur amphibiens, poissons et invertébrés",
      "Perturbation des chaînes alimentaires aquatiques",
      "Occupation des meilleurs sites de thermorégulation",
      "Hybridation possible avec espèces apparentées",
      "Risque sanitaire (salmonellose pour humains)",
    ],
    conseils: [
      "Ne JAMAIS relâcher de tortues d'aquarium dans la nature",
      "Capture avec nasses ou pièges flottants adaptés",
      "Stérilisation des individus capturés avant placement en refuge",
      "Campagnes de sensibilisation dans animaleries et écoles",
      "Interdiction de vente recommandée",
      "Mise en place de refuges pour tortues abandonnées",
      "Surveillance des plans d'eau publics (parcs urbains)",
      "Retrait des pontes sur berges si détectées",
      "Favoriser populations de tortues natives (habitats)",
      "Signalement obligatoire des abandons",
      "Responsabilisation des propriétaires d'aquariums",
      "Contrôle vétérinaire des individus capturés (maladies)",
    ],
    periodeIntervention:
      "Printemps-été (avril-septembre) période d'activité maximale",
    dangerSante: "FAIBLE - Morsures possibles, risque de salmonellose",
    statutLegal: "Espèce interdite de vente et relâcher depuis 1997",
  },

  "Rattus norvegicus": {
    type: "animal",
    nomCommun: "Rat surmulot (Rat d'égout)",
    nomArabe: "الجرذ النرويجي",
    famille: "Muridae",
    classe: "Mammifères",
    origine: "Asie centrale",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Rattus_norvegicus_1.jpg/300px-Rattus_norvegicus_1.jpg",
    description:
      "Grand rat de 20-30 cm (sans queue), gris-brun, queue plus courte que corps. Très prolifique (5-7 portées/an, 6-12 petits).",
    risques: [
      "Transmission de maladies graves (leptospirose, peste, salmonellose)",
      "Contamination des denrées alimentaires",
      "Dégâts importants aux infrastructures (câbles, canalisations)",
      "Pertes agricoles majeures (récoltes, stocks)",
      "Prédation sur œufs et jeunes d'oiseaux natifs",
      "Compétition avec petits mammifères locaux",
      "Coûts économiques considérables",
      "Vecteur de puces et autres parasites",
    ],
    conseils: [
      "Élimination des sources de nourriture et abris",
      "Fermeture hermétique des locaux de stockage alimentaire",
      "Piégeage mécanique (zones sensibles sans rodenticides)",
      "Utilisation de rodenticides anticoagulants en appâts sécurisés",
      "Rotation des anticoagulants (éviter résistance)",
      "Inspection régulière des bâtiments et égouts",
      "Élimination rigoureuse des déchets organiques",
      "Protection des câbles et tuyauteries",
      "Maintien de zones tampon autour bâtiments (3-5 m)",
      "Surveillance des ports et zones de stockage",
      "Formation du personnel à la détection des signes",
      "Intervention professionnelle pour fortes infestations",
      "Ne jamais utiliser de poisons en accès libre (danger faune)",
      "Mesures d'hygiène strictes dans industries alimentaires",
    ],
    periodeIntervention: "Toute l'année, surveillance accrue automne-hiver",
    dangerSante: "ÉLEVÉ - Nombreuses zoonoses, morsures dangereuses",
    statutLegal:
      "Lutte obligatoire dans zones urbanisées et établissements alimentaires",
  },

  "Mus musculus": {
    type: "animal",
    nomCommun: "Souris domestique",
    nomArabe: "فأر المنزل",
    famille: "Muridae",
    classe: "Mammifères",
    origine: "Asie centrale",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Mus_musculus_-_House_mouse.jpg/300px-Mus_musculus_-_House_mouse.jpg",
    description:
      "Petite souris de 7-10 cm (sans queue), gris, grandes oreilles. Très prolifique (5-10 portées/an, 4-8 petits).",
    risques: [
      "Contamination des denrées alimentaires (urine, excréments)",
      "Transmission de maladies (salmonellose, hantavirus)",
      "Dégâts matériels (câbles électriques, isolants, documents)",
      "Pertes économiques dans stockages alimentaires",
      "Compétition avec micromammifères natifs dans milieux naturels",
      "Prédation sur graines de plantes rares",
      "Coûts de gestion et contrôle",
    ],
    conseils: [
      "Prévention par hygiène rigoureuse et stockage hermétique",
      "Colmatage de tous les points d'entrée (>6 mm)",
      "Piégeage avec tapettes mécaniques (méthode préférentielle)",
      "Utilisation de rodenticides uniquement en dernier recours",
      "Inspection régulière des zones à risque",
      "Élimination des sources d'eau et nourriture",
      "Nettoyage fréquent des zones de stockage",
      "Utilisation de conteneurs métalliques ou plastique épais",
      "Rotation des cultures dans milieux agricoles",
      "Pièges à capture vivante puis élimination humaine",
      "Éviter poisons dans habitations (enfants, animaux domestiques)",
      "Maintien de populations de prédateurs naturels (rapaces)",
    ],
    periodeIntervention: "Toute l'année, pics automne-hiver (entrée bâtiments)",
    dangerSante: "MOYEN - Maladies transmissibles, allergies",
    statutLegal: "Contrôle requis dans établissements alimentaires",
  },

  "Gambusia affinis": {
    type: "animal",
    nomCommun: "Gambusie",
    nomArabe: "غامبوزيا",
    famille: "Poeciliidae",
    classe: "Poissons",
    origine: "Sud des États-Unis",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Gambusia_affinis.jpg/300px-Gambusia_affinis.jpg",
    description:
      "Petit poisson de 3-6 cm, gris-brun. Introduit pour contrôle des moustiques. Très agressif et prolifique (ovovivipare).",
    risques: [
      "Prédation agressive sur alevins de poissons natifs",
      "Destruction des larves d'amphibiens",
      "Compétition alimentaire avec poissons locaux",
      "Perturbation des chaînes alimentaires aquatiques",
      "Inefficacité relative contre moustiques (préfère autres proies)",
      "Transmission potentielle de parasites",
      "Dégradation de la qualité écologique des plans d'eau",
    ],
    conseils: [
      "Arrêter immédiatement toute nouvelle introduction",
      "Favoriser prédateurs naturels des moustiques (libellules, batraciens)",
      "Gestion des eaux stagnantes (élimination, circulation)",
      "Pêche électrique pour retrait dans zones sensibles",
      "Restauration des habitats de reproduction des amphibiens",
      "Sensibilisation sur alternatives au contrôle des moustiques",
      "Utilisation de larvicides biologiques (Bti) si nécessaire",
      "Protection des poissons natifs (zones refuges)",
      "Interdiction de transfert entre plans d'eau",
      "Surveillance des populations dans cours d'eau",
      "Évaluation écologique avant toute intervention de contrôle",
      "Préférer méthodes mécaniques (élimination gîtes larvaires)",
    ],
    periodeIntervention:
      "Printemps-été (avril-octobre) période de reproduction",
    dangerSante: "NUL - Aucun danger direct",
    statutLegal: "Introduction contrôlée et découragée",
  },
};

// ========== COORDONNÉES DES GOUVERNORATS TUNISIENS ==========

const governorateCoordinates = {
  // Nord
  Tunis: [36.8065, 10.1815],
  Ariana: [36.8625, 10.1956],
  "Ben Arous": [36.7472, 10.2189],
  Manouba: [36.8081, 10.0965],
  Bizerte: [37.2746, 9.8739],
  Nabeul: [36.4516, 10.7358],
  Zaghouan: [36.4028, 10.1431],
  Béja: [36.7256, 9.1817],
  Jendouba: [36.5011, 8.7803],
  Kef: [36.1741, 8.705],
  Siliana: [36.0853, 9.3706],

  // Centre
  Sousse: [35.8245, 10.6347],
  Monastir: [35.7774, 10.8261],
  Mahdia: [35.5047, 11.0622],
  Sfax: [34.7406, 10.7603],
  Kairouan: [35.6781, 10.0963],
  Kasserine: [35.1675, 8.8306],
  "Sidi Bouzid": [35.0381, 9.4858],

  // Sud
  Gabès: [33.8815, 10.0982],
  Médenine: [33.3547, 10.5053],
  Tataouine: [32.9294, 10.4517],
  Gafsa: [34.425, 8.7842],
  Tozeur: [33.9197, 8.1339],
  Kébili: [33.7047, 8.9692],
};

// Fonction d'initialisation de la carte
function initMap() {
  console.log("📍 Initialisation de la carte...");

  // Créer la carte centrée sur la Tunisie
  map = L.map("map").setView([34.0, 9.5], 6);

  // Ajouter le fond de carte OpenStreetMap
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
    maxZoom: 18,
  }).addTo(map);

  // Créer un layer pour les marqueurs
  markersLayer = L.layerGroup().addTo(map);

  console.log("✅ Carte initialisée avec succès");
}

// Gestion du formulaire
document.getElementById("searchForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  console.log("🔍 Formulaire soumis");

  const species = document.getElementById("species").value;
  const region = document.getElementById("region").value;

  // Stocker les valeurs actuelles
  currentSpecies = species;
  currentRegion = region;

  console.log(`Espèce sélectionnée: ${species}`);
  console.log(`Région sélectionnée: ${region}`);

  if (!species || !region) {
    alert("⚠️ Veuillez sélectionner une espèce et un gouvernorat");
    return;
  }

  // Afficher le chargement
  document.getElementById("loading").style.display = "block";
  document.getElementById("statsSection").style.display = "none";
  document.getElementById("chartsSection").style.display = "none";

  try {
    console.log("📡 Appel API en cours...");

    // Appel à l'API .NET
    const response = await fetch(
      `${API_URL}/MapData/predictions?species=${encodeURIComponent(
        species
      )}&region=${encodeURIComponent(region)}`
    );

    console.log("📥 Réponse API reçue:", response.status);

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    console.log("✅ Données reçues:", data);

    // Stocker les données pour le PDF
    currentAnalysisData = data;

    // Afficher les statistiques
    displayStatistics(data);

    // Afficher les graphiques
    displayCharts(data);

    // Afficher les données sur la carte
    displayDataOnMap(data, region);
  } catch (error) {
    console.error("❌ Erreur lors de la récupération des données:", error);
    alert(
      "❌ Erreur lors de la récupération des données. Vérifiez que l'API est démarrée."
    );
  } finally {
    // Masquer le chargement
    document.getElementById("loading").style.display = "none";
  }
});

// Afficher les statistiques
function displayStatistics(data) {
  console.log("📊 Affichage des statistiques...");

  const infestedCount = data.infestedZones?.length || 0;
  const highRiskCount = data.highRiskPredictions?.length || 0;

  // Calculer probabilité moyenne et max
  let avgProb = 0;
  let maxProb = 0;

  if (highRiskCount > 0) {
    const probabilities = data.highRiskPredictions.map((p) => p.probability);
    avgProb = probabilities.reduce((a, b) => a + b, 0) / probabilities.length;
    maxProb = Math.max(...probabilities);
  }

  // Mettre à jour les éléments
  document.getElementById("statInfested").textContent = infestedCount;
  document.getElementById("statHighRisk").textContent = highRiskCount;
  document.getElementById("statAvgProb").textContent =
    (avgProb * 100).toFixed(1) + "%";
  document.getElementById("statMaxProb").textContent =
    (maxProb * 100).toFixed(1) + "%";

  // Afficher la section
  document.getElementById("statsSection").style.display = "block";

  console.log("✅ Statistiques affichées");
}

// Afficher les graphiques
function displayCharts(data) {
  console.log("📈 Création des graphiques...");

  // Détruire les anciens graphiques
  if (riskDistributionChart) {
    riskDistributionChart.destroy();
  }
  if (probabilityChart) {
    probabilityChart.destroy();
  }

  const highRiskPredictions = data.highRiskPredictions || [];

  if (highRiskPredictions.length === 0) {
    console.log("⚠️ Pas de données pour les graphiques");
    return;
  }

  // Graphique 1: Distribution des niveaux de risque
  const riskLevels = {
    "Très élevé (>85%)": 0,
    "Élevé (75-85%)": 0,
    "Modéré-Élevé (70-75%)": 0,
  };

  highRiskPredictions.forEach((pred) => {
    const prob = pred.probability;
    if (prob > 0.85) {
      riskLevels["Très élevé (>85%)"]++;
    } else if (prob > 0.75) {
      riskLevels["Élevé (75-85%)"]++;
    } else {
      riskLevels["Modéré-Élevé (70-75%)"]++;
    }
  });

  const ctx1 = document
    .getElementById("riskDistributionChart")
    .getContext("2d");
  riskDistributionChart = new Chart(ctx1, {
    type: "doughnut",
    data: {
      labels: Object.keys(riskLevels),
      datasets: [
        {
          data: Object.values(riskLevels),
          backgroundColor: ["#e74c3c", "#f39c12", "#f1c40f"],
          borderWidth: 2,
          borderColor: "#fff",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
        },
        title: {
          display: false,
        },
      },
    },
  });

  // Graphique 2: Évolution des probabilités
  const sortedPredictions = [...highRiskPredictions].sort(
    (a, b) => b.probability - a.probability
  );
  const topPredictions = sortedPredictions.slice(0, 10);

  const ctx2 = document.getElementById("probabilityChart").getContext("2d");
  probabilityChart = new Chart(ctx2, {
    type: "bar",
    data: {
      labels: topPredictions.map((_, i) => `Zone ${i + 1}`),
      datasets: [
        {
          label: "Probabilité d'invasion (%)",
          data: topPredictions.map((p) => (p.probability * 100).toFixed(1)),
          backgroundColor: topPredictions.map((p) => {
            if (p.probability > 0.85) return "#e74c3c";
            if (p.probability > 0.75) return "#f39c12";
            return "#f1c40f";
          }),
          borderColor: topPredictions.map((p) => {
            if (p.probability > 0.85) return "#c0392b";
            if (p.probability > 0.75) return "#d68910";
            return "#d4ac0d";
          }),
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            callback: function (value) {
              return value + "%";
            },
          },
        },
      },
      plugins: {
        legend: {
          display: false,
        },
      },
    },
  });

  // Afficher la section
  document.getElementById("chartsSection").style.display = "block";

  console.log("✅ Graphiques créés");
}

// Afficher les données sur la carte
function displayDataOnMap(data, region) {
  console.log("🗺️ Affichage des données sur la carte...");

  // Effacer les marqueurs précédents
  markersLayer.clearLayers();

  // Centrer la carte sur le gouvernorat
  if (governorateCoordinates[region]) {
    map.setView(governorateCoordinates[region], 9);
    console.log(`📍 Carte centrée sur ${region}`);
  }

  // Afficher les zones infestées (historique 2024)
  if (data.infestedZones && data.infestedZones.length > 0) {
    console.log(`🔴 Affichage de ${data.infestedZones.length} zones infestées`);

    data.infestedZones.forEach((zone, index) => {
      // Marqueur rouge pour zones infestées
      const marker = L.circleMarker([zone.latitude, zone.longitude], {
        color: "#c0392b",
        fillColor: "#e74c3c",
        fillOpacity: 0.7,
        radius: 10,
        weight: 2,
      }).addTo(markersLayer);

      marker.bindPopup(`
                <div style="min-width: 200px;">
                    <strong style="color: #e74c3c; font-size: 14px;">🔴 Zone Infestée</strong><br>
                    <strong>Lieu:</strong> ${
                      zone.location || "Non spécifié"
                    }<br>
                    <strong>Date:</strong> ${zone.date || "2024"}<br>
                    <strong>Coordonnées:</strong> ${zone.latitude.toFixed(
                      4
                    )}, ${zone.longitude.toFixed(4)}
                </div>
            `);

      console.log(
        `  - Zone ${index + 1}: [${zone.latitude}, ${zone.longitude}]`
      );
    });
  }

  // Afficher les prédictions à risque élevé (>70%)
  if (data.highRiskPredictions && data.highRiskPredictions.length > 0) {
    console.log(
      `🟠 Affichage de ${data.highRiskPredictions.length} zones à risque élevé`
    );

    data.highRiskPredictions.forEach((pred, index) => {
      // Couleur selon niveau de risque
      let color, fillColor;
      if (pred.probability > 0.85) {
        color = "#c0392b";
        fillColor = "#e74c3c";
      } else if (pred.probability > 0.75) {
        color = "#d68910";
        fillColor = "#f39c12";
      } else {
        color = "#d4ac0d";
        fillColor = "#f1c40f";
      }

      // Marqueur pour risque élevé
      const marker = L.circleMarker([pred.latitude, pred.longitude], {
        color: color,
        fillColor: fillColor,
        fillOpacity: 0.6,
        radius: 8,
        weight: 2,
      }).addTo(markersLayer);

      marker.bindPopup(`
                <div style="min-width: 200px;">
                    <strong style="color: ${fillColor}; font-size: 14px;">🟠 Risque Élevé</strong><br>
                    <strong>Probabilité:</strong> ${(
                      pred.probability * 100
                    ).toFixed(1)}%<br>
                    <strong>Prévision:</strong> 2025<br>
                    <strong>Coordonnées:</strong> ${pred.latitude.toFixed(
                      4
                    )}, ${pred.longitude.toFixed(4)}
                </div>
            `);

      console.log(
        `  - Prédiction ${index + 1}: [${pred.latitude}, ${
          pred.longitude
        }] - ${(pred.probability * 100).toFixed(1)}%`
      );
    });
  }

  console.log("✅ Données affichées sur la carte");
}

// Export Excel
document.getElementById("downloadExcel").addEventListener("click", async () => {
  console.log("📊 Génération du fichier Excel...");

  if (!currentSpecies || !currentRegion || !currentAnalysisData) {
    alert("⚠️ Veuillez d'abord effectuer une analyse");
    return;
  }

  try {
    // Créer un nouveau classeur
    const wb = XLSX.utils.book_new();

    // Feuille 1: Informations générales
    const infoData = [
      ["Rapport d'Analyse - Espèces Invasives"],
      [],
      ["Date du rapport", new Date().toLocaleDateString("fr-FR")],
      ["Heure", new Date().toLocaleTimeString("fr-FR")],
      ["Espèce", currentSpecies],
      ["Gouvernorat", currentRegion],
      [],
      ["Résumé"],
      ["Zones infestées", currentAnalysisData.infestedZones?.length || 0],
      [
        "Zones à risque élevé",
        currentAnalysisData.highRiskPredictions?.length || 0,
      ],
    ];

    const ws1 = XLSX.utils.aoa_to_sheet(infoData);
    XLSX.utils.book_append_sheet(wb, ws1, "Informations");

    // Feuille 2: Zones infestées
    if (
      currentAnalysisData.infestedZones &&
      currentAnalysisData.infestedZones.length > 0
    ) {
      const infestedData = [["N°", "Latitude", "Longitude", "Lieu", "Date"]];

      currentAnalysisData.infestedZones.forEach((zone, index) => {
        infestedData.push([
          index + 1,
          zone.latitude.toFixed(4),
          zone.longitude.toFixed(4),
          zone.location || "Non spécifié",
          zone.date || "2024",
        ]);
      });

      const ws2 = XLSX.utils.aoa_to_sheet(infestedData);
      XLSX.utils.book_append_sheet(wb, ws2, "Zones Infestées");
    }

    // Feuille 3: Prédictions à risque élevé
    if (
      currentAnalysisData.highRiskPredictions &&
      currentAnalysisData.highRiskPredictions.length > 0
    ) {
      const predictionsData = [
        ["N°", "Latitude", "Longitude", "Probabilité (%)", "Niveau de Risque"],
      ];

      currentAnalysisData.highRiskPredictions.forEach((pred, index) => {
        const probability = (pred.probability * 100).toFixed(1);
        let riskLevel = "";

        if (pred.probability > 0.85) {
          riskLevel = "Très élevé";
        } else if (pred.probability > 0.75) {
          riskLevel = "Élevé";
        } else {
          riskLevel = "Modéré-Élevé";
        }

        predictionsData.push([
          index + 1,
          pred.latitude.toFixed(4),
          pred.longitude.toFixed(4),
          probability,
          riskLevel,
        ]);
      });

      const ws3 = XLSX.utils.aoa_to_sheet(predictionsData);
      XLSX.utils.book_append_sheet(wb, ws3, "Prédictions Risque Élevé");
    }

    // Feuille 4: Informations sur l'espèce
    const speciesInfo = speciesDatabase[currentSpecies];
    if (speciesInfo) {
      const speciesData = [
        ["Fiche Espèce Invasive"],
        [],
        ["Nom scientifique", currentSpecies],
        ["Nom commun", speciesInfo.nomCommun],
        ["Nom arabe", speciesInfo.nomArabe],
        ["Type", speciesInfo.type],
        ["Famille", speciesInfo.famille],
        ["Origine", speciesInfo.origine],
        ["Danger santé", speciesInfo.dangerSante],
        ["Statut légal", speciesInfo.statutLegal],
        ["Période intervention", speciesInfo.periodeIntervention],
        [],
        ["Description"],
        [speciesInfo.description],
        [],
        ["Risques associés"],
      ];

      speciesInfo.risques.forEach((risque) => {
        speciesData.push([risque]);
      });

      speciesData.push([]);
      speciesData.push(["Conseils de gestion"]);

      speciesInfo.conseils.forEach((conseil, index) => {
        speciesData.push([`${index + 1}. ${conseil}`]);
      });

      const ws4 = XLSX.utils.aoa_to_sheet(speciesData);
      XLSX.utils.book_append_sheet(wb, ws4, "Fiche Espèce");
    }

    // Générer et télécharger le fichier
    const fileName = `analyse_${currentSpecies.replace(
      /\s+/g,
      "_"
    )}_${currentRegion.replace(/\s+/g, "_")}_${Date.now()}.xlsx`;
    XLSX.writeFile(wb, fileName);

    console.log("✅ Fichier Excel généré:", fileName);
  } catch (error) {
    console.error("❌ Erreur lors de la génération Excel:", error);
    alert("❌ Erreur lors de la génération du fichier Excel: " + error.message);
  }
});

// Génération du rapport PDF amélioré avec photos et carte
document.getElementById("downloadPDF").addEventListener("click", async () => {
  console.log("📄 Génération du PDF amélioré...");

  if (!currentSpecies || !currentRegion || !currentAnalysisData) {
    alert("⚠️ Veuillez d'abord effectuer une analyse");
    return;
  }

  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let yPosition = 20;
    const pageHeight = 280;
    const margin = 20;
    const lineHeight = 7;

    const speciesInfo = speciesDatabase[currentSpecies];

    // ========== PAGE 1: EN-TÊTE ==========

    // Titre principal
    doc.setFontSize(20);
    doc.setTextColor(39, 174, 96);
    doc.text("Rapport d'Analyse Détaillé", margin, yPosition);
    yPosition += 10;
    doc.text("Espèces Invasives - Tunisie", margin, yPosition);
    yPosition += 5;

    // Ligne de séparation
    doc.setDrawColor(39, 174, 96);
    doc.setLineWidth(0.5);
    doc.line(margin, yPosition, 190, yPosition);
    yPosition += 10;

    // Informations de base
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text(
      `Date du rapport: ${new Date().toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })}`,
      margin,
      yPosition
    );
    yPosition += lineHeight + 2;

    doc.setFontSize(13);
    doc.setFont(undefined, "bold");
    doc.text(`Espèce: ${currentSpecies}`, margin, yPosition);
    yPosition += lineHeight;

    if (speciesInfo) {
      doc.setFont(undefined, "italic");
      doc.setFontSize(11);
      doc.text(
        `${speciesInfo.nomCommun} - ${speciesInfo.nomArabe}`,
        margin + 5,
        yPosition
      );
      yPosition += lineHeight;

      // Badge de type
      const typeColor =
        speciesInfo.type === "plante" ? [39, 174, 96] : [230, 126, 34];
      doc.setFillColor(typeColor[0], typeColor[1], typeColor[2]);
      doc.roundedRect(margin, yPosition - 4, 25, 6, 1, 1, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFont(undefined, "bold");
      doc.setFontSize(9);
      doc.text(
        speciesInfo.type === "plante" ? "🌿 Plante" : "🦎 Animal",
        margin + 2,
        yPosition
      );
      yPosition += lineHeight + 2;
    }

    doc.setFont(undefined, "bold");
    doc.setFontSize(13);
    doc.setTextColor(0, 0, 0);
    doc.text(`Gouvernorat: ${currentRegion}`, margin, yPosition);
    yPosition += lineHeight + 5;

    // Capture de la carte
    console.log("📸 Capture de la carte...");
    try {
      const mapElement = document.getElementById("map");
      const canvas = await html2canvas(mapElement, {
        useCORS: true,
        allowTaint: true,
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const imgWidth = 170;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      if (yPosition + imgHeight > pageHeight - 20) {
        doc.addPage();
        yPosition = margin;
      }

      doc.addImage(imgData, "PNG", margin, yPosition, imgWidth, imgHeight);
      yPosition += imgHeight + 10;

      console.log("✅ Carte capturée");
    } catch (error) {
      console.error("⚠️ Erreur capture carte:", error);
    }

    // Photo de l'espèce
    if (speciesInfo && speciesInfo.photoUrl) {
      console.log("📸 Ajout de la photo de l'espèce...");

      if (yPosition > pageHeight - 80) {
        doc.addPage();
        yPosition = margin;
      }

      doc.setFont(undefined, "bold");
      doc.setFontSize(12);
      doc.setTextColor(39, 174, 96);
      doc.text("Photo de l'espèce", margin, yPosition);
      yPosition += lineHeight;

      try {
        // Note: En production, il faudrait héberger les images localement
        // Pour le moment, on ajoute juste l'URL
        doc.setFont(undefined, "italic");
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.text("Voir photo: " + speciesInfo.photoUrl, margin, yPosition);
        yPosition += lineHeight + 5;
      } catch (error) {
        console.error("⚠️ Erreur ajout photo:", error);
      }
    }

    // ========== STATISTIQUES ==========

    const infestedCount = currentAnalysisData.infestedZones?.length || 0;
    const highRiskCount = currentAnalysisData.highRiskPredictions?.length || 0;

    let avgProb = 0;
    let maxProb = 0;

    if (highRiskCount > 0) {
      const probabilities = currentAnalysisData.highRiskPredictions.map(
        (p) => p.probability
      );
      avgProb = probabilities.reduce((a, b) => a + b, 0) / probabilities.length;
      maxProb = Math.max(...probabilities);
    }

    if (yPosition > pageHeight - 40) {
      doc.addPage();
      yPosition = margin;
    }

    doc.setFont(undefined, "bold");
    doc.setFontSize(13);
    doc.setTextColor(39, 174, 96);
    doc.text("Statistiques de l'analyse", margin, yPosition);
    yPosition += lineHeight + 2;

    doc.setFont(undefined, "normal");
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);

    doc.text(
      `🔴 Zones actuellement infestées: ${infestedCount}`,
      margin + 5,
      yPosition
    );
    yPosition += lineHeight;
    doc.text(
      `🟠 Zones à risque élevé (>70%): ${highRiskCount}`,
      margin + 5,
      yPosition
    );
    yPosition += lineHeight;
    doc.text(
      `📊 Probabilité moyenne: ${(avgProb * 100).toFixed(1)}%`,
      margin + 5,
      yPosition
    );
    yPosition += lineHeight;
    doc.text(
      `📈 Risque maximal détecté: ${(maxProb * 100).toFixed(1)}%`,
      margin + 5,
      yPosition
    );
    yPosition += lineHeight + 5;

    // ========== DESCRIPTION DE L'ESPÈCE ==========

    if (speciesInfo) {
      if (yPosition > pageHeight - 60) {
        doc.addPage();
        yPosition = margin;
      }

      doc.setFont(undefined, "bold");
      doc.setFontSize(13);
      doc.setTextColor(39, 174, 96);
      doc.text("Fiche d'identité de l'espèce", margin, yPosition);
      yPosition += lineHeight + 2;

      doc.setFont(undefined, "normal");
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);

      const infoItems = [
        [`Famille: ${speciesInfo.famille || speciesInfo.classe}`, ""],
        [`Origine: ${speciesInfo.origine}`, ""],
        [`Statut légal: ${speciesInfo.statutLegal}`, ""],
      ];

      infoItems.forEach((item) => {
        doc.text(item[0], margin + 5, yPosition);
        yPosition += lineHeight - 1;
      });

      yPosition += 3;

      const descLines = doc.splitTextToSize(speciesInfo.description, 165);
      descLines.forEach((line) => {
        if (yPosition > pageHeight - 20) {
          doc.addPage();
          yPosition = margin;
        }
        doc.text(line, margin + 5, yPosition);
        yPosition += lineHeight - 1;
      });
      yPosition += 3;

      // Niveau de danger
      doc.setFont(undefined, "bold");
      doc.setFontSize(11);
      if (
        speciesInfo.dangerSante.includes("TRÈS ÉLEVÉ") ||
        speciesInfo.dangerSante.includes("ÉLEVÉ")
      ) {
        doc.setTextColor(231, 76, 60);
      } else if (speciesInfo.dangerSante.includes("MOYEN")) {
        doc.setTextColor(243, 156, 18);
      } else {
        doc.setTextColor(52, 152, 219);
      }
      doc.text(
        `⚠️ Danger santé: ${speciesInfo.dangerSante}`,
        margin,
        yPosition
      );
      yPosition += lineHeight + 5;
    }

    // ========== TABLEAU DES PRÉDICTIONS ==========

    if (highRiskCount > 0) {
      if (yPosition > pageHeight - 80) {
        doc.addPage();
        yPosition = margin;
      }

      doc.setFont(undefined, "bold");
      doc.setFontSize(13);
      doc.setTextColor(39, 174, 96);
      doc.text("Détail des zones à risque élevé", margin, yPosition);
      yPosition += lineHeight + 2;

      // En-têtes du tableau
      doc.setFillColor(39, 174, 96);
      doc.rect(margin, yPosition, 170, 8, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFont(undefined, "bold");
      doc.setFontSize(9);
      doc.text("N°", margin + 2, yPosition + 6);
      doc.text("Latitude", margin + 15, yPosition + 6);
      doc.text("Longitude", margin + 50, yPosition + 6);
      doc.text("Probabilité", margin + 90, yPosition + 6);
      doc.text("Niveau de risque", margin + 130, yPosition + 6);
      yPosition += 8;

      // Lignes du tableau
      doc.setFont(undefined, "normal");
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(8);

      currentAnalysisData.highRiskPredictions.forEach((pred, index) => {
        // Vérifier si on a besoin d'une nouvelle page
        if (yPosition > pageHeight - 20) {
          doc.addPage();
          yPosition = margin;
        }

        // Alterner les couleurs de fond
        if (index % 2 === 0) {
          doc.setFillColor(245, 245, 245);
          doc.rect(margin, yPosition, 170, 7, "F");
        }

        const probability = (pred.probability * 100).toFixed(1);
        let riskText = "";
        let riskColor = [0, 0, 0];

        if (pred.probability > 0.85) {
          riskText = "Très élevé";
          riskColor = [192, 57, 43];
        } else if (pred.probability > 0.75) {
          riskText = "Élevé";
          riskColor = [231, 76, 60];
        } else {
          riskText = "Modéré-Élevé";
          riskColor = [243, 156, 18];
        }

        doc.setTextColor(0, 0, 0);
        doc.text(`${index + 1}`, margin + 2, yPosition + 5);
        doc.text(pred.latitude.toFixed(4), margin + 15, yPosition + 5);
        doc.text(pred.longitude.toFixed(4), margin + 50, yPosition + 5);
        doc.text(`${probability}%`, margin + 90, yPosition + 5);

        doc.setTextColor(riskColor[0], riskColor[1], riskColor[2]);
        doc.setFont(undefined, "bold");
        doc.text(riskText, margin + 130, yPosition + 5);
        doc.setFont(undefined, "normal");

        yPosition += 7;
      });

      yPosition += 5;
    }

    // ========== NOUVELLE PAGE: RISQUES ET CONSEILS ==========

    doc.addPage();
    yPosition = margin;

    if (speciesInfo) {
      // Risques associés
      doc.setFont(undefined, "bold");
      doc.setFontSize(14);
      doc.setTextColor(231, 76, 60);
      doc.text("⚠️ Risques associés à cette espèce", margin, yPosition);
      yPosition += lineHeight + 3;

      doc.setFont(undefined, "normal");
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);

      speciesInfo.risques.forEach((risque, index) => {
        const bulletLines = doc.splitTextToSize(`• ${risque}`, 165);
        bulletLines.forEach((line) => {
          if (yPosition > pageHeight - 20) {
            doc.addPage();
            yPosition = margin;
          }
          doc.text(line, margin + 5, yPosition);
          yPosition += lineHeight - 1;
        });
      });
      yPosition += 5;

      // Période d'intervention
      doc.setFont(undefined, "bold");
      doc.setFontSize(11);
      doc.setTextColor(52, 152, 219);
      const periodLines = doc.splitTextToSize(
        `📅 Période d'intervention optimale: ${speciesInfo.periodeIntervention}`,
        165
      );
      periodLines.forEach((line) => {
        doc.text(line, margin, yPosition);
        yPosition += lineHeight;
      });
      yPosition += 3;

      // Conseils de gestion
      if (yPosition > pageHeight - 100) {
        doc.addPage();
        yPosition = margin;
      }

      doc.setFont(undefined, "bold");
      doc.setFontSize(14);
      doc.setTextColor(39, 174, 96);
      doc.text("✓ Conseils de gestion et de prévention", margin, yPosition);
      yPosition += lineHeight + 3;

      doc.setFont(undefined, "normal");
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);

      speciesInfo.conseils.forEach((conseil, index) => {
        if (yPosition > pageHeight - 20) {
          doc.addPage();
          yPosition = margin;
        }

        const conseilLines = doc.splitTextToSize(
          `${index + 1}. ${conseil}`,
          165
        );
        conseilLines.forEach((line) => {
          doc.text(line, margin + 5, yPosition);
          yPosition += lineHeight - 1;
        });
        yPosition += 2;
      });
    }

    // ========== RECOMMANDATIONS GÉNÉRALES ==========

    if (yPosition > pageHeight - 80) {
      doc.addPage();
      yPosition = margin;
    } else {
      yPosition += 5;
    }

    doc.setFont(undefined, "bold");
    doc.setFontSize(13);
    doc.setTextColor(39, 174, 96);
    doc.text("Recommandations générales d'intervention", margin, yPosition);
    yPosition += lineHeight + 2;

    doc.setFont(undefined, "normal");
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);

    const generalRecommendations = [
      "Mettre en place une surveillance continue des zones identifiées",
      "Former les agents locaux à l'identification précise de l'espèce",
      "Coordonner les actions avec les autorités régionales et nationales",
      "Documenter photographiquement toutes les interventions",
      "Tenir un registre détaillé des zones traitées et des méthodes utilisées",
      "Prévoir des interventions de suivi régulières (minimum annuelles)",
      "Sensibiliser activement la population locale aux risques",
      "Mettre en place des barrières préventives si techniquement possible",
      "Évaluer l'efficacité des mesures prises",
      "Partager les retours d'expérience avec d'autres gouvernorats",
    ];

    generalRecommendations.forEach((rec) => {
      if (yPosition > pageHeight - 20) {
        doc.addPage();
        yPosition = margin;
      }
      const recLines = doc.splitTextToSize(`• ${rec}`, 165);
      recLines.forEach((line) => {
        doc.text(line, margin + 5, yPosition);
        yPosition += lineHeight - 1;
      });
    });

    // ========== PIED DE PAGE (sur toutes les pages) ==========

    const totalPages = doc.internal.pages.length - 1;

    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);

      // Ligne de séparation en bas
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.5);
      doc.line(margin, 275, 190, 275);

      // Texte du pied de page
      doc.setFontSize(8);
      doc.setTextColor(128, 128, 128);
      doc.setFont(undefined, "italic");
      doc.text(
        "Office National de la Protection des Végétaux - République Tunisienne",
        margin,
        282
      );
      doc.text(`Page ${i}/${totalPages}`, 180, 282);

      // Date de génération
      doc.text(
        `Généré le ${new Date().toLocaleDateString("fr-FR")}`,
        105,
        282,
        { align: "center" }
      );
    }

    // Sauvegarder le PDF
    const fileName = `rapport_${currentSpecies.replace(
      /\s+/g,
      "_"
    )}_${currentRegion.replace(/\s+/g, "_")}_${Date.now()}.pdf`;
    doc.save(fileName);

    console.log("✅ PDF généré avec succès:", fileName);
  } catch (error) {
    console.error("❌ Erreur lors de la génération du PDF:", error);
    alert("❌ Erreur lors de la génération du PDF: " + error.message);
  }
});

// Initialiser la carte au chargement de la page
window.addEventListener("load", () => {
  console.log("🌐 Page chargée, initialisation...");
  initMap();
});
// ========== FICHIER ADDITIONNEL POUR NDVI ET SIGNALEMENT CITOYEN ==========
// À ajouter à la fin de app.js existant

// ========== FONCTIONNALITÉS NDVI (IMAGERIE SATELLITE) ==========

// Gestion du formulaire d'analyse satellite
document
  .getElementById("satelliteForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    console.log("🛰️ Analyse satellite demandée");

    const region = document.getElementById("satelliteRegion").value;

    if (!region) {
      alert("⚠️ Veuillez sélectionner un gouvernorat");
      return;
    }

    // Afficher le chargement
    document.getElementById("satelliteLoading").style.display = "block";
    document.getElementById("satelliteResults").style.display = "none";

    try {
      console.log(`📡 Appel API Satellite pour ${region}...`);

      const response = await fetch(
        `${API_URL}/Satellite/region/${encodeURIComponent(region)}`
      );

      console.log("📥 Réponse Satellite reçue:", response.status);

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();
      console.log("✅ Données satellite reçues:", data);

      // Afficher les résultats
      displaySatelliteResults(data);
    } catch (error) {
      console.error("❌ Erreur analyse satellite:", error);
      alert(
        "❌ Erreur lors de l'analyse satellite. Vérifiez que l'API est démarrée."
      );
    } finally {
      document.getElementById("satelliteLoading").style.display = "none";
    }
  });

// Afficher les résultats NDVI
function displaySatelliteResults(data) {
  console.log("🛰️ Affichage des résultats NDVI...");

  // Mettre à jour les statistiques
  document.getElementById("ndviHealthy").textContent =
    data.healthyVegetation || 0;
  document.getElementById("ndviModerate").textContent =
    data.moderateVegetation || 0;
  document.getElementById("ndviSparse").textContent =
    data.sparseVegetation || 0;
  document.getElementById("ndviChanges").textContent =
    data.changesDetected || 0;

  // Afficher la section
  document.getElementById("satelliteResults").style.display = "block";

  // Analyser et afficher les points sur la carte si nécessaire
  if (data.analyses && data.analyses.length > 0) {
    console.log(`📊 ${data.analyses.length} points NDVI analysés`);

    // Optionnel: Afficher les points NDVI sur la carte
    // addNdviLayerToMap(data.analyses);
  }

  console.log("✅ Résultats NDVI affichés");
}

// ========== FONCTIONNALITÉS SIGNALEMENT CITOYEN ==========

// Charger les signalements au chargement de l'onglet
document
  .getElementById("reports-tab")
  .addEventListener("click", loadCitizenReports);

// Variable pour stocker la photo en base64
let photoBase64 = null;

// Gestion de l'upload de photo
document.getElementById("reportPhoto").addEventListener("change", function (e) {
  const file = e.target.files[0];

  if (file) {
    console.log("📷 Photo sélectionnée:", file.name);

    // Vérifier la taille (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("⚠️ La photo est trop grande. Maximum 5MB.");
      e.target.value = "";
      return;
    }

    // Lire le fichier et convertir en base64
    const reader = new FileReader();

    reader.onload = function (event) {
      photoBase64 = event.target.result;

      // Afficher un aperçu
      const preview = document.getElementById("photoPreview");
      preview.innerHTML = `<img src="${photoBase64}" class="report-preview" alt="Aperçu">`;

      console.log("✅ Photo convertie en base64");
    };

    reader.onerror = function () {
      console.error("❌ Erreur lecture photo");
      alert("❌ Erreur lors de la lecture de la photo");
    };

    reader.readAsDataURL(file);
  }
});

// Soumettre un signalement citoyen
document.getElementById("submitReport").addEventListener("click", async () => {
  console.log("📡 Soumission du signalement citoyen...");

  // Récupérer les données du formulaire
  const reportData = {
    speciesName: document.getElementById("reportSpecies").value,
    region: document.getElementById("reportRegion").value,
    locationDetails: document.getElementById("reportLocation").value,
    description: document.getElementById("reportDescription").value,
    latitude: parseFloat(document.getElementById("reportLat").value) || 0,
    longitude: parseFloat(document.getElementById("reportLon").value) || 0,
    reporterName: document.getElementById("reportName").value,
    reporterPhone: document.getElementById("reportPhone").value,
    reporterEmail: document.getElementById("reportEmail").value,
    photoBase64: photoBase64,
    photoFormat: photoBase64 ? "image/jpeg" : null,
  };

  // Validation
  if (
    !reportData.speciesName ||
    !reportData.region ||
    !reportData.description ||
    !reportData.reporterName
  ) {
    alert("⚠️ Veuillez remplir tous les champs obligatoires (*)");
    return;
  }

  // Si pas de coordonnées, utiliser le centre du gouvernorat
  if (reportData.latitude === 0 || reportData.longitude === 0) {
    const coords = governorateCoordinates[reportData.region];
    if (coords) {
      reportData.latitude = coords[0];
      reportData.longitude = coords[1];
    }
  }

  console.log("📤 Envoi du signalement:", reportData);

  try {
    const response = await fetch(`${API_URL}/CitizenReports`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(reportData),
    });

    console.log("📥 Réponse API:", response.status);

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const result = await response.json();
    console.log("✅ Signalement créé:", result);

    // Fermer le modal
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("reportModal")
    );
    modal.hide();

    // Réinitialiser le formulaire
    document.getElementById("citizenReportForm").reset();
    document.getElementById("photoPreview").innerHTML = "";
    photoBase64 = null;

    // Afficher un message de succès
    alert(
      "✅ Merci pour votre signalement ! Il sera vérifié par nos experts dans les plus brefs délais."
    );

    // Recharger les signalements
    loadCitizenReports();
  } catch (error) {
    console.error("❌ Erreur lors de l'envoi:", error);
    alert("❌ Erreur lors de l'envoi du signalement. Veuillez réessayer.");
  }
});

// Charger les signalements citoyens
async function loadCitizenReports() {
  console.log("📡 Chargement des signalements citoyens...");

  try {
    // Charger les signalements récents
    const reportsResponse = await fetch(
      `${API_URL}/CitizenReports/recent?count=10`
    );

    if (!reportsResponse.ok) {
      throw new Error(`Erreur HTTP: ${reportsResponse.status}`);
    }

    const reports = await reportsResponse.json();
    console.log(`✅ ${reports.length} signalements chargés`);

    // Charger les statistiques
    const statsResponse = await fetch(`${API_URL}/CitizenReports/statistics`);

    if (!statsResponse.ok) {
      throw new Error(`Erreur HTTP: ${statsResponse.status}`);
    }

    const stats = await statsResponse.json();
    console.log("✅ Statistiques chargées:", stats);

    // Afficher les signalements
    displayCitizenReports(reports);

    // Afficher les statistiques
    displayReportsStatistics(stats);
  } catch (error) {
    console.error("❌ Erreur chargement signalements:", error);
    document.getElementById("reportsList").innerHTML = `
            <div class="alert alert-warning">
                <i class="fas fa-exclamation-triangle"></i> Impossible de charger les signalements. Vérifiez que l'API est démarrée.
            </div>
        `;
  }
}

// Afficher les signalements
function displayCitizenReports(reports) {
  const container = document.getElementById("reportsList");

  if (reports.length === 0) {
    container.innerHTML =
      '<p class="text-muted">Aucun signalement pour le moment.</p>';
    return;
  }

  let html = "";

  reports.forEach((report) => {
    const priorityClass = `priority-${report.priorityLevel}`;
    const priorityText = ["", "Faible", "Moyen", "Élevé", "Urgent"][
      report.priorityLevel
    ];

    const statusIcon = report.isValidated
      ? '<i class="fas fa-check-circle text-success"></i>'
      : '<i class="fas fa-clock text-warning"></i>';

    const date = new Date(report.observationDate).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    html += `
            <div class="card citizen-report-card mb-3">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <h5 class="card-title">
                                ${statusIcon} ${report.speciesName}
                                <span class="priority-badge ${priorityClass}">
                                    Priorité: ${priorityText}
                                </span>
                            </h5>
                            <p class="card-text">
                                <strong><i class="fas fa-map-marker-alt"></i> ${
                                  report.region
                                }</strong>
                                ${
                                  report.locationDetails
                                    ? " - " + report.locationDetails
                                    : ""
                                }
                            </p>
                            <p class="card-text text-muted">${
                              report.description
                            }</p>
                        </div>
                        ${
                          report.photoBase64
                            ? `
                            <div class="ms-3">
                                <img src="${report.photoBase64}" alt="Photo" style="width: 100px; height: 100px; object-fit: cover; border-radius: 8px;">
                            </div>
                        `
                            : ""
                        }
                    </div>
                    <div class="mt-2">
                        <small class="text-muted">
                            <i class="fas fa-user"></i> ${
                              report.reporterName
                            } • 
                            <i class="fas fa-calendar"></i> ${date} • 
                            <i class="fas fa-tag"></i> ${report.status}
                        </small>
                    </div>
                </div>
            </div>
        `;
  });

  container.innerHTML = html;
}

// Afficher les statistiques des signalements
function displayReportsStatistics(stats) {
  const container = document.getElementById("reportsStats");

  const html = `
        <div class="mb-3">
            <div class="d-flex justify-content-between">
                <span>Total:</span>
                <strong>${stats.total}</strong>
            </div>
        </div>
        <div class="mb-3">
            <div class="d-flex justify-content-between">
                <span>En attente:</span>
                <strong class="text-warning">${stats.pending}</strong>
            </div>
        </div>
        <div class="mb-3">
            <div class="d-flex justify-content-between">
                <span>Validés:</span>
                <strong class="text-success">${stats.validated}</strong>
            </div>
        </div>
        <div class="mb-3">
            <div class="d-flex justify-content-between">
                <span>Rejetés:</span>
                <strong class="text-danger">${stats.rejected}</strong>
            </div>
        </div>
        
        <hr>
        
        <h6 class="mt-3">Par région</h6>
        ${stats.byRegion
          .slice(0, 5)
          .map(
            (item) => `
            <div class="d-flex justify-content-between mb-2">
                <small>${item.region}:</small>
                <strong>${item.count}</strong>
            </div>
        `
          )
          .join("")}
        
        <hr>
        
        <h6 class="mt-3">Par priorité</h6>
        ${stats.byPriority
          .map((item) => {
            const labels = ["", "Faible", "Moyen", "Élevé", "Urgent"];
            return `
                <div class="d-flex justify-content-between mb-2">
                    <small>${labels[item.priority]}:</small>
                    <strong>${item.count}</strong>
                </div>
            `;
          })
          .join("")}
    `;

  container.innerHTML = html;
}

// Obtenir la position GPS de l'utilisateur (si autorisé)
if (navigator.geolocation) {
  console.log("📍 Géolocalisation disponible");

  // Bouton pour obtenir la position GPS
  const gpsButton = document.createElement("button");
  gpsButton.className = "btn btn-sm btn-outline-primary mt-2";
  gpsButton.innerHTML =
    '<i class="fas fa-crosshairs"></i> Utiliser ma position GPS';
  gpsButton.type = "button";

  gpsButton.addEventListener("click", () => {
    console.log("📍 Demande de géolocalisation...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log("✅ Position obtenue:", position.coords);

        document.getElementById("reportLat").value =
          position.coords.latitude.toFixed(4);
        document.getElementById("reportLon").value =
          position.coords.longitude.toFixed(4);

        alert("✅ Position GPS obtenue avec succès !");
      },
      (error) => {
        console.error("❌ Erreur géolocalisation:", error);
        alert(
          "❌ Impossible d'obtenir la position GPS. Veuillez activer la géolocalisation."
        );
      }
    );
  });

  // Ajouter le bouton après le champ Longitude
  document.getElementById("reportLon").parentElement.appendChild(gpsButton);
}

console.log("✅ Fonctionnalités NDVI et Signalement Citoyen chargées");
