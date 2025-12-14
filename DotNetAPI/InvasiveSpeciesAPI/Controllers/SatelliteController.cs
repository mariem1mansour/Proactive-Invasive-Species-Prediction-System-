using Microsoft.AspNetCore.Mvc;
using InvasiveSpeciesAPI.Services;
using System.Threading.Tasks;

namespace InvasiveSpeciesAPI.Controllers
{
  [ApiController]
  [Route("api/[controller]")]
  public class SatelliteController : ControllerBase
  {
    private readonly SatelliteService _satelliteService;

    public SatelliteController(SatelliteService satelliteService)
    {
      _satelliteService = satelliteService;
      Console.WriteLine("🎮 SatelliteController initialisé");
    }

    /// <summary>
    /// Obtenir l'analyse NDVI pour un point
    /// GET: api/Satellite/ndvi?lat=35.8245&lon=10.6347
    /// </summary>
    [HttpGet("ndvi")]
    public async Task<ActionResult<NdviResponse>> GetNdviAnalysis(
        [FromQuery] double lat,
        [FromQuery] double lon)
    {
      Console.WriteLine($"📡 GET /Satellite/ndvi?lat={lat}&lon={lon}");

      var result = await _satelliteService.GetNdviAnalysisAsync(lat, lon);

      if (result == null)
      {
        return StatusCode(500, new { error = "Erreur lors de l'analyse NDVI" });
      }

      return Ok(result);
    }

    /// <summary>
    /// Analyser une région complète
    /// GET: api/Satellite/region/Sousse
    /// </summary>
    [HttpGet("region/{region}")]
    public async Task<ActionResult<object>> AnalyzeRegion(string region)
    {
      Console.WriteLine($"📡 GET /Satellite/region/{region}");

      var results = await _satelliteService.AnalyzeRegionAsync(region);

      var summary = new
      {
        Region = region,
        TotalPoints = results.Count,
        HealthyVegetation = results.Count(r => r.NdviValue > 0.6),
        ModerateVegetation = results.Count(r => r.NdviValue >= 0.4 && r.NdviValue <= 0.6),
        SparseVegetation = results.Count(r => r.NdviValue < 0.4),
        ChangesDetected = results.Count(r => r.ChangeDetected),
        AverageNdvi = results.Average(r => r.NdviValue),
        Analyses = results
      };

      return Ok(summary);
    }
  }
}