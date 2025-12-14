using System;
using System.Net.Http;
using System.Net.Http.Json;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using System.Text.Json.Serialization;

namespace InvasiveSpeciesAPI.Services
{
  /// <summary>
  /// Classe pour représenter une requête d'imagerie satellite
  /// </summary>
  public class SatelliteImageRequest
  {
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
  }

  /// <summary>
  /// Classe pour représenter une réponse NDVI
  /// </summary>
  public class NdviResponse
  {
    [JsonPropertyName("ndvi_value")]
    public double NdviValue { get; set; }

    [JsonPropertyName("health_status")]
    public string HealthStatus { get; set; } = string.Empty;

    [JsonPropertyName("change_detected")]
    public bool ChangeDetected { get; set; }

    [JsonPropertyName("image_url")]
    public string? ImageUrl { get; set; }

    [JsonPropertyName("analysis_date")]
    public DateTime AnalysisDate { get; set; }
  }

  /// <summary>
  /// Service pour l'analyse d'images satellites et calcul NDVI
  /// </summary>
  public class SatelliteService
  {
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;

    public SatelliteService(HttpClient httpClient, IConfiguration configuration)
    {
      _httpClient = httpClient;
      _configuration = configuration;

      Console.WriteLine("🛰️ Service Satellite initialisé");
    }

    /// <summary>
    /// Obtenir l'analyse NDVI pour une zone
    /// </summary>
    public async Task<NdviResponse?> GetNdviAnalysisAsync(double latitude, double longitude)
    {
      try
      {
        Console.WriteLine($"🛰️ Analyse NDVI pour [{latitude}, {longitude}]");

        // Simuler une analyse NDVI (en production, utiliser API Sentinel Hub, Planet, etc.)
        var ndviValue = SimulateNdviCalculation(latitude, longitude);
        var healthStatus = DetermineHealthStatus(ndviValue);
        var changeDetected = DetectChange(ndviValue);

        var response = new NdviResponse
        {
          NdviValue = ndviValue,
          HealthStatus = healthStatus,
          ChangeDetected = changeDetected,
          ImageUrl = GenerateNdviImageUrl(latitude, longitude),
          AnalysisDate = DateTime.UtcNow
        };

        Console.WriteLine($"✅ NDVI: {ndviValue:F3}, Statut: {healthStatus}");

        return response;
      }
      catch (Exception ex)
      {
        Console.WriteLine($"❌ Erreur analyse NDVI: {ex.Message}");
        return null;
      }
    }

    /// <summary>
    /// Simuler le calcul NDVI (en production, utiliser vraies données satellites)
    /// </summary>
    private double SimulateNdviCalculation(double latitude, double longitude)
    {
      // Simulation basée sur position géographique
      var random = new Random((int)(latitude * 1000 + longitude * 1000));

      // NDVI typique:
      // -1 à 0: Eau, neige
      // 0 à 0.2: Sol nu, zones urbaines
      // 0.2 à 0.5: Végétation clairsemée
      // 0.5 à 0.8: Végétation dense saine
      // 0.8 à 1: Végétation très dense

      return 0.2 + random.NextDouble() * 0.6; // Entre 0.2 et 0.8
    }

    /// <summary>
    /// Déterminer le statut de santé de la végétation
    /// </summary>
    private string DetermineHealthStatus(double ndvi)
    {
      if (ndvi < 0.2) return "Sol nu / Urbain";
      if (ndvi < 0.4) return "Végétation faible";
      if (ndvi < 0.6) return "Végétation modérée";
      if (ndvi < 0.8) return "Végétation saine";
      return "Végétation très dense";
    }

    /// <summary>
    /// Détecter un changement anormal (potentiel invasion)
    /// </summary>
    private bool DetectChange(double ndvi)
    {
      // En production, comparer avec données historiques
      // Invasion souvent associée à augmentation soudaine de NDVI
      return ndvi > 0.7; // Seuil d'alerte
    }

    /// <summary>
    /// Générer une URL d'image NDVI (exemple avec Sentinel Hub)
    /// </summary>
    private string GenerateNdviImageUrl(double latitude, double longitude)
    {
      // En production, utiliser vraie API comme Sentinel Hub
      // Pour démo, on utilise OpenStreetMap coloré
      var zoom = 14;
      return $"https://tile.openstreetmap.org/{zoom}/{(int)((longitude + 180) / 360 * (1 << zoom))}/{(int)((1 - Math.Log(Math.Tan(latitude * Math.PI / 180) + 1 / Math.Cos(latitude * Math.PI / 180)) / Math.PI) / 2 * (1 << zoom))}.png";
    }

    /// <summary>
    /// Analyser une zone complète pour détecter des anomalies
    /// </summary>
    public async Task<List<NdviResponse>> AnalyzeRegionAsync(string region)
    {
      Console.WriteLine($"🛰️ Analyse satellite de la région: {region}");

      var results = new List<NdviResponse>();

      // Coordonnées de la région
      var coords = GetRegionCenter(region);

      // Analyser une grille de 5x5 points autour du centre
      for (int i = -2; i <= 2; i++)
      {
        for (int j = -2; j <= 2; j++)
        {
          var lat = coords.Item1 + (i * 0.05);
          var lon = coords.Item2 + (j * 0.05);

          var analysis = await GetNdviAnalysisAsync(lat, lon);
          if (analysis != null)
          {
            results.Add(analysis);
          }
        }
      }

      Console.WriteLine($"✅ {results.Count} points analysés");
      return results;
    }

    private (double, double) GetRegionCenter(string region)
    {
      // Coordonnées centrales des gouvernorats
      return region switch
      {
        "Tunis" => (36.8065, 10.1815),
        "Ariana" => (36.8625, 10.1956),
        "Ben Arous" => (36.7472, 10.2189),
        "Manouba" => (36.8081, 10.0965),
        "Bizerte" => (37.2746, 9.8739),
        "Nabeul" => (36.4516, 10.7358),
        "Zaghouan" => (36.4028, 10.1431),
        "Béja" => (36.7256, 9.1817),
        "Jendouba" => (36.5011, 8.7803),
        "Kef" => (36.1741, 8.7050),
        "Siliana" => (36.0853, 9.3706),
        "Sousse" => (35.8245, 10.6347),
        "Monastir" => (35.7774, 10.8261),
        "Mahdia" => (35.5047, 11.0622),
        "Sfax" => (34.7406, 10.7603),
        "Kairouan" => (35.6781, 10.0963),
        "Kasserine" => (35.1675, 8.8306),
        "Sidi Bouzid" => (35.0381, 9.4858),
        "Gabès" => (33.8815, 10.0982),
        "Médenine" => (33.3547, 10.5053),
        "Tataouine" => (32.9294, 10.4517),
        "Gafsa" => (34.4250, 8.7842),
        "Tozeur" => (33.9197, 8.1339),
        "Kébili" => (33.7047, 8.9692),
        _ => (35.0, 10.0)
      };
    }
  }
}