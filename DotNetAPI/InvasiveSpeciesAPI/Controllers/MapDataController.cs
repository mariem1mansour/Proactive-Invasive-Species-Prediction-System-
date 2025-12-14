using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InvasiveSpeciesAPI.Data;
using InvasiveSpeciesAPI.Models;
using InvasiveSpeciesAPI.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace InvasiveSpeciesAPI.Controllers
{
  [ApiController]
  [Route("api/[controller]")]
  public class MapDataController : ControllerBase
  {
    private readonly ApplicationDbContext _context;
    private readonly MlPredictionService _mlService;

    public MapDataController(ApplicationDbContext context, MlPredictionService mlService)
    {
      _context = context;
      _mlService = mlService;
      Console.WriteLine("🎮 MapDataController initialisé");
    }

    /// <summary>
    /// Classe pour les zones infestées
    /// </summary>
    public class InfestedZone
    {
      public double Latitude { get; set; }
      public double Longitude { get; set; }
      public string? Location { get; set; }
      public string Date { get; set; } = string.Empty;
    }

    /// <summary>
    /// Classe pour les prédictions à risque élevé
    /// </summary>
    public class HighRiskPrediction
    {
      public double Latitude { get; set; }
      public double Longitude { get; set; }
      public double Probability { get; set; }
    }

    /// <summary>
    /// Classe pour la réponse complète
    /// </summary>
    public class MapDataResponse
    {
      public List<InfestedZone> InfestedZones { get; set; } = new();
      public List<HighRiskPrediction> HighRiskPredictions { get; set; } = new();
    }

    /// <summary>
    /// Obtenir les données de la carte (zones infestées + prédictions)
    /// GET: api/MapData/predictions?species=Ambrosia&region=Sousse
    /// </summary>
    [HttpGet("predictions")]
    public async Task<ActionResult<MapDataResponse>> GetPredictions(
        [FromQuery] string species,
        [FromQuery] string region)
    {
      Console.WriteLine($"📡 GET /predictions appelé");
      Console.WriteLine($"   Espèce: {species}");
      Console.WriteLine($"   Région: {region}");

      try
      {
        var response = new MapDataResponse();

        // 1. Récupérer les zones déjà infestées depuis la base de données
        Console.WriteLine("🔍 Recherche des zones infestées dans la BD...");

        var infestedSightings = await _context.InvasiveSightings
            .Where(s => s.Species == species && s.Region == region && s.IsInfested)
            .ToListAsync();

        Console.WriteLine($"✅ {infestedSightings.Count} zones infestées trouvées");

        response.InfestedZones = infestedSightings.Select(s => new InfestedZone
        {
          Latitude = s.Latitude,
          Longitude = s.Longitude,
          Location = s.Location,
          Date = s.ObservationDate.ToString("yyyy-MM-dd")
        }).ToList();

        // 2. Générer des prédictions pour des points autour de la région
        Console.WriteLine("🤖 Génération des prédictions ML...");

        // Coordonnées approximatives des régions
        var regionCoords = GetRegionCoordinates(region);

        // Générer 20 points autour de la région
        var predictions = new List<HighRiskPrediction>();
        var random = new Random();

        for (int i = 0; i < 20; i++)
        {
          // Générer des coordonnées aléatoires autour du centre de la région
          double lat = regionCoords.Item1 + (random.NextDouble() - 0.5) * 0.5;
          double lon = regionCoords.Item2 + (random.NextDouble() - 0.5) * 0.5;

          // Créer une requête de prédiction avec des données environnementales fictives
          var predRequest = new PredictionRequest
          {
            Temperature = 20 + random.NextDouble() * 15,
            Humidity = 40 + random.NextDouble() * 50,
            Rainfall = random.NextDouble() * 80,
            Distance_to_water = random.NextDouble() * 30,
            Population_density = 100 + random.NextDouble() * 3000,
            Agricultural_activity = random.NextDouble()
          };

          // Obtenir la prédiction
          var predResult = await _mlService.GetPredictionAsync(predRequest);

          if (predResult != null && predResult.Probability > 0.7)
          {
            predictions.Add(new HighRiskPrediction
            {
              Latitude = lat,
              Longitude = lon,
              Probability = predResult.Probability
            });

            Console.WriteLine($"   🟠 Point à risque trouvé: [{lat:F4}, {lon:F4}] - {predResult.Probability:P}");
          }
        }

        response.HighRiskPredictions = predictions;
        Console.WriteLine($"✅ {predictions.Count} zones à risque élevé identifiées");

        return Ok(response);
      }
      catch (Exception ex)
      {
        Console.WriteLine($"❌ Erreur dans GetPredictions: {ex.Message}");
        Console.WriteLine($"   Stack trace: {ex.StackTrace}");
        return StatusCode(500, new { error = ex.Message });
      }
    }

    /// <summary>
    /// Obtenir les coordonnées approximatives d'une région
    /// </summary>
    private (double, double) GetRegionCoordinates(string region)
    {
      return region switch
      {
        "Sousse" => (35.8245, 10.6347),
        "Tunis" => (36.8065, 10.1815),
        "Sfax" => (34.7406, 10.7603),
        "Bizerte" => (37.2746, 9.8739),
        _ => (35.0, 10.0)
      };
    }

    /// <summary>
    /// Ajouter une observation manuelle
    /// POST: api/MapData/sighting
    /// </summary>
    [HttpPost("sighting")]
    public async Task<ActionResult<InvasiveSighting>> AddSighting([FromBody] InvasiveSighting sighting)
    {
      Console.WriteLine("📡 POST /sighting appelé");
      Console.WriteLine($"   Espèce: {sighting.Species}");

      try
      {
        _context.InvasiveSightings.Add(sighting);
        await _context.SaveChangesAsync();

        Console.WriteLine($"✅ Observation ajoutée avec ID: {sighting.Id}");

        return CreatedAtAction(nameof(GetSighting), new { id = sighting.Id }, sighting);
      }
      catch (Exception ex)
      {
        Console.WriteLine($"❌ Erreur lors de l'ajout: {ex.Message}");
        return StatusCode(500, new { error = ex.Message });
      }
    }

    /// <summary>
    /// Obtenir une observation par ID
    /// GET: api/MapData/sighting/5
    /// </summary>
    [HttpGet("sighting/{id}")]
    public async Task<ActionResult<InvasiveSighting>> GetSighting(int id)
    {
      Console.WriteLine($"📡 GET /sighting/{id} appelé");

      var sighting = await _context.InvasiveSightings.FindAsync(id);

      if (sighting == null)
      {
        Console.WriteLine($"❌ Observation {id} non trouvée");
        return NotFound();
      }

      Console.WriteLine($"✅ Observation {id} trouvée");
      return sighting;
    }

    /// <summary>
    /// Vérifier la santé de l'API
    /// GET: api/MapData/health
    /// </summary>
    [HttpGet("health")]
    public async Task<ActionResult> HealthCheck()
    {
      Console.WriteLine("📡 GET /health appelé");

      var dbHealthy = await _context.Database.CanConnectAsync();
      var mlHealthy = await _mlService.IsApiHealthyAsync();

      Console.WriteLine($"   BD: {(dbHealthy ? "✅" : "❌")}");
      Console.WriteLine($"   ML API: {(mlHealthy ? "✅" : "❌")}");

      return Ok(new
      {
        status = "running",
        database = dbHealthy ? "connected" : "disconnected",
        mlApi = mlHealthy ? "connected" : "disconnected"
      });
    }
  }
}