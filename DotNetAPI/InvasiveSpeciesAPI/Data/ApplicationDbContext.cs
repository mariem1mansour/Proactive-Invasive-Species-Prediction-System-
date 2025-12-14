using Microsoft.EntityFrameworkCore;
using InvasiveSpeciesAPI.Models;

namespace InvasiveSpeciesAPI.Data
{
  /// <summary>
  /// Contexte de base de données pour Entity Framework Core
  /// </summary>
  public class ApplicationDbContext : DbContext
  {
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
      Console.WriteLine("📊 DbContext initialisé");
    }

    // Tables
    public DbSet<InvasiveSighting> InvasiveSightings { get; set; }
    public DbSet<CitizenReport> CitizenReports { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
      base.OnModelCreating(modelBuilder);

      Console.WriteLine("🔧 Configuration du modèle de données...");

      // Configuration de la table InvasiveSightings
      modelBuilder.Entity<InvasiveSighting>(entity =>
      {
        entity.ToTable("InvasiveSightings");

        entity.HasIndex(e => e.Species);
        entity.HasIndex(e => e.Region);
        entity.HasIndex(e => e.ObservationDate);
      });

      // Configuration de la table CitizenReports
      modelBuilder.Entity<CitizenReport>(entity =>
      {
        entity.ToTable("CitizenReports");

        entity.HasIndex(e => e.SpeciesName);
        entity.HasIndex(e => e.Region);
        entity.HasIndex(e => e.Status);
        entity.HasIndex(e => e.ObservationDate);
        entity.HasIndex(e => e.IsValidated);
        entity.HasIndex(e => e.PriorityLevel);
      });

      Console.WriteLine("✅ Modèle de données configuré");
    }
  }
}