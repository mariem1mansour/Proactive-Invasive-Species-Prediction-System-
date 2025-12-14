using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InvasiveSpeciesAPI.Data;
using InvasiveSpeciesAPI.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace InvasiveSpeciesAPI.Controllers
{
  [ApiController]
  [Route("api/[controller]")]
  public class CitizenReportsController : ControllerBase
  {
    private readonly ApplicationDbContext _context;

    public CitizenReportsController(ApplicationDbContext context)
    {
      _context = context;
      Console.WriteLine("🎮 CitizenReportsController initialisé");
    }

    /// <summary>
    /// Soumettre un nouveau signalement citoyen
    /// POST: api/CitizenReports
    /// </summary>
    [HttpPost]
    public async Task<ActionResult<CitizenReport>> SubmitReport([FromBody] CitizenReport report)
    {
      Console.WriteLine("📡 POST /CitizenReports - Nouveau signalement");
      Console.WriteLine($"   Espèce: {report.SpeciesName}");
      Console.WriteLine($"   Région: {report.Region}");
      Console.WriteLine($"   Signalant: {report.ReporterName}");

      try
      {
        // Calculer le niveau de priorité
        report.PriorityLevel = CalculatePriority(report);
        report.CreatedAt = DateTime.UtcNow;
        report.Status = "En attente";

        _context.CitizenReports.Add(report);
        await _context.SaveChangesAsync();

        Console.WriteLine($"✅ Signalement créé avec ID: {report.Id}, Priorité: {report.PriorityLevel}");

        return CreatedAtAction(nameof(GetReport), new { id = report.Id }, report);
      }
      catch (Exception ex)
      {
        Console.WriteLine($"❌ Erreur lors de la création: {ex.Message}");
        return StatusCode(500, new { error = ex.Message });
      }
    }

    /// <summary>
    /// Obtenir un signalement par ID
    /// GET: api/CitizenReports/5
    /// </summary>
    [HttpGet("{id}")]
    public async Task<ActionResult<CitizenReport>> GetReport(int id)
    {
      Console.WriteLine($"📡 GET /CitizenReports/{id}");

      var report = await _context.CitizenReports.FindAsync(id);

      if (report == null)
      {
        Console.WriteLine($"❌ Signalement {id} non trouvé");
        return NotFound();
      }

      // Incrémenter le compteur de vues
      report.ViewCount++;
      await _context.SaveChangesAsync();

      Console.WriteLine($"✅ Signalement {id} trouvé");
      return report;
    }

    /// <summary>
    /// Obtenir tous les signalements
    /// GET: api/CitizenReports
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<CitizenReport>>> GetAllReports(
        [FromQuery] string? region = null,
        [FromQuery] string? status = null,
        [FromQuery] bool? validated = null,
        [FromQuery] int? priority = null)
    {
      Console.WriteLine("📡 GET /CitizenReports");

      var query = _context.CitizenReports.AsQueryable();

      // Filtres
      if (!string.IsNullOrEmpty(region))
      {
        query = query.Where(r => r.Region == region);
        Console.WriteLine($"   Filtre région: {region}");
      }

      if (!string.IsNullOrEmpty(status))
      {
        query = query.Where(r => r.Status == status);
        Console.WriteLine($"   Filtre statut: {status}");
      }

      if (validated.HasValue)
      {
        query = query.Where(r => r.IsValidated == validated.Value);
        Console.WriteLine($"   Filtre validé: {validated.Value}");
      }

      if (priority.HasValue)
      {
        query = query.Where(r => r.PriorityLevel == priority.Value);
        Console.WriteLine($"   Filtre priorité: {priority.Value}");
      }

      var reports = await query
          .OrderByDescending(r => r.PriorityLevel)
          .ThenByDescending(r => r.CreatedAt)
          .ToListAsync();

      Console.WriteLine($"✅ {reports.Count} signalements trouvés");

      return reports;
    }

    /// <summary>
    /// Obtenir les signalements récents
    /// GET: api/CitizenReports/recent
    /// </summary>
    [HttpGet("recent")]
    public async Task<ActionResult<IEnumerable<CitizenReport>>> GetRecentReports([FromQuery] int count = 10)
    {
      Console.WriteLine($"📡 GET /CitizenReports/recent?count={count}");

      var reports = await _context.CitizenReports
          .OrderByDescending(r => r.CreatedAt)
          .Take(count)
          .ToListAsync();

      Console.WriteLine($"✅ {reports.Count} signalements récents trouvés");

      return reports;
    }

    /// <summary>
    /// Obtenir les signalements par région
    /// GET: api/CitizenReports/region/Sousse
    /// </summary>
    [HttpGet("region/{region}")]
    public async Task<ActionResult<IEnumerable<CitizenReport>>> GetReportsByRegion(string region)
    {
      Console.WriteLine($"📡 GET /CitizenReports/region/{region}");

      var reports = await _context.CitizenReports
          .Where(r => r.Region == region)
          .OrderByDescending(r => r.CreatedAt)
          .ToListAsync();

      Console.WriteLine($"✅ {reports.Count} signalements trouvés pour {region}");

      return reports;
    }

    /// <summary>
    /// Valider un signalement
    /// PUT: api/CitizenReports/5/validate
    /// </summary>
    [HttpPut("{id}/validate")]
    public async Task<IActionResult> ValidateReport(int id, [FromBody] ValidationRequest request)
    {
      Console.WriteLine($"📡 PUT /CitizenReports/{id}/validate");

      var report = await _context.CitizenReports.FindAsync(id);

      if (report == null)
      {
        Console.WriteLine($"❌ Signalement {id} non trouvé");
        return NotFound();
      }

      report.IsValidated = true;
      report.Status = "Validé";
      report.ValidatedAt = DateTime.UtcNow;
      report.ValidatedBy = request.ValidatedBy;
      report.AdminNotes = request.Notes;

      await _context.SaveChangesAsync();

      Console.WriteLine($"✅ Signalement {id} validé par {request.ValidatedBy}");

      return NoContent();
    }

    /// <summary>
    /// Rejeter un signalement
    /// PUT: api/CitizenReports/5/reject
    /// </summary>
    [HttpPut("{id}/reject")]
    public async Task<IActionResult> RejectReport(int id, [FromBody] ValidationRequest request)
    {
      Console.WriteLine($"📡 PUT /CitizenReports/{id}/reject");

      var report = await _context.CitizenReports.FindAsync(id);

      if (report == null)
      {
        Console.WriteLine($"❌ Signalement {id} non trouvé");
        return NotFound();
      }

      report.Status = "Rejeté";
      report.ValidatedAt = DateTime.UtcNow;
      report.ValidatedBy = request.ValidatedBy;
      report.AdminNotes = request.Notes;

      await _context.SaveChangesAsync();

      Console.WriteLine($"✅ Signalement {id} rejeté par {request.ValidatedBy}");

      return NoContent();
    }

    /// <summary>
    /// Supprimer un signalement
    /// DELETE: api/CitizenReports/5
    /// </summary>
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteReport(int id)
    {
      Console.WriteLine($"📡 DELETE /CitizenReports/{id}");

      var report = await _context.CitizenReports.FindAsync(id);

      if (report == null)
      {
        Console.WriteLine($"❌ Signalement {id} non trouvé");
        return NotFound();
      }

      _context.CitizenReports.Remove(report);
      await _context.SaveChangesAsync();

      Console.WriteLine($"✅ Signalement {id} supprimé");

      return NoContent();
    }

    /// <summary>
    /// Obtenir les statistiques des signalements
    /// GET: api/CitizenReports/statistics
    /// </summary>
    [HttpGet("statistics")]
    public async Task<ActionResult<object>> GetStatistics()
    {
      Console.WriteLine("📡 GET /CitizenReports/statistics");

      var total = await _context.CitizenReports.CountAsync();
      var pending = await _context.CitizenReports.CountAsync(r => r.Status == "En attente");
      var validated = await _context.CitizenReports.CountAsync(r => r.IsValidated);
      var rejected = await _context.CitizenReports.CountAsync(r => r.Status == "Rejeté");

      var byRegion = await _context.CitizenReports
          .GroupBy(r => r.Region)
          .Select(g => new { Region = g.Key, Count = g.Count() })
          .OrderByDescending(x => x.Count)
          .ToListAsync();

      var byPriority = await _context.CitizenReports
          .GroupBy(r => r.PriorityLevel)
          .Select(g => new { Priority = g.Key, Count = g.Count() })
          .OrderBy(x => x.Priority)
          .ToListAsync();

      var stats = new
      {
        Total = total,
        Pending = pending,
        Validated = validated,
        Rejected = rejected,
        ByRegion = byRegion,
        ByPriority = byPriority
      };

      Console.WriteLine($"✅ Statistiques calculées: {total} signalements au total");

      return stats;
    }

    /// <summary>
    /// Calculer le niveau de priorité d'un signalement
    /// </summary>
    private int CalculatePriority(CitizenReport report)
    {
      int priority = 1; // Par défaut: Faible

      // Espèces à forte priorité
      var highPrioritySpecies = new[] { "Ambrosia artemisiifolia", "Eichhornia crassipes", "Procambarus clarkii" };
      if (highPrioritySpecies.Contains(report.SpeciesName))
      {
        priority = 3;
      }

      // Avec photo: +1 priorité
      if (!string.IsNullOrEmpty(report.PhotoBase64))
      {
        priority++;
      }

      // Description détaillée: +1 priorité
      if (!string.IsNullOrEmpty(report.Description) && report.Description.Length > 50)
      {
        priority++;
      }

      // Maximum 4 (Urgent)
      return Math.Min(priority, 4);
    }

    /// <summary>
    /// Classe pour la validation des signalements
    /// </summary>
    public class ValidationRequest
    {
      public string ValidatedBy { get; set; } = string.Empty;
      public string? Notes { get; set; }
    }
  }
}