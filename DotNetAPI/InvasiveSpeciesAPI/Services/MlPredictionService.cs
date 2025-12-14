using System;
using System.Net.Http;
using System.Net.Http.Json;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;

namespace InvasiveSpeciesAPI.Services
{
  /// <summary>
  /// Classe pour représenter une requête de prédiction
  /// </summary>
  public class PredictionRequest
  {
    public double Temperature { get; set; }
    public double Humidity { get; set; }
    public double Rainfall { get; set; }
    public double Distance_to_water { get; set; }
    public double Population_density { get; set; }
    public double Agricultural_activity { get; set; }
  }

  /// <summary>
  /// Classe pour représenter une réponse de prédiction
  /// </summary>
  public class PredictionResponse
  {
    public int Prediction { get; set; }
    public double Probability { get; set; }
    public string Risk_level { get; set; } = string.Empty;
  }

  /// <summary>
  /// Service pour communiquer avec l'API Python de Machine Learning
  /// </summary>
  public class MlPredictionService
  {
    private readonly HttpClient _httpClient;
    private readonly string _pythonApiUrl;

    public MlPredictionService(HttpClient httpClient, IConfiguration configuration)
    {
      _httpClient = httpClient;
      _pythonApiUrl = configuration["PythonML:ApiUrl"] ?? "http://localhost:8000";

      Console.WriteLine($"🤖 Service ML initialisé avec URL: {_pythonApiUrl}");
    }

    /// <summary>
    /// Obtenir une prédiction depuis l'API Python
    /// </summary>
    public async Task<PredictionResponse?> GetPredictionAsync(PredictionRequest request)
    {
      try
      {
        Console.WriteLine("📡 Appel de l'API Python pour prédiction...");
        Console.WriteLine($"   Données: Temp={request.Temperature}, Humid={request.Humidity}");

        var response = await _httpClient.PostAsJsonAsync($"{_pythonApiUrl}/predict", request);

        Console.WriteLine($"📥 Réponse API Python: {response.StatusCode}");

        if (response.IsSuccessStatusCode)
        {
          var result = await response.Content.ReadFromJsonAsync<PredictionResponse>();
          Console.WriteLine($"✅ Prédiction reçue: Probabilité={result?.Probability:P}");
          return result;
        }
        else
        {
          Console.WriteLine($"❌ Erreur API Python: {response.StatusCode}");
          return null;
        }
      }
      catch (Exception ex)
      {
        Console.WriteLine($"❌ Exception lors de l'appel API Python: {ex.Message}");
        return null;
      }
    }

    /// <summary>
    /// Vérifier si l'API Python est accessible
    /// </summary>
    public async Task<bool> IsApiHealthyAsync()
    {
      try
      {
        Console.WriteLine("🔍 Vérification de la santé de l'API Python...");

        var response = await _httpClient.GetAsync($"{_pythonApiUrl}/health");

        if (response.IsSuccessStatusCode)
        {
          Console.WriteLine("✅ API Python en bonne santé");
          return true;
        }
        else
        {
          Console.WriteLine($"⚠️ API Python non accessible: {response.StatusCode}");
          return false;
        }
      }
      catch (Exception ex)
      {
        Console.WriteLine($"❌ API Python inaccessible: {ex.Message}");
        return false;
      }
    }
  }
}