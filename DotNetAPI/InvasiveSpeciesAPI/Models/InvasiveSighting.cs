using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace InvasiveSpeciesAPI.Models
{
  /// <summary>
  /// Représente une observation d'espèce invasive
  /// </summary>
  public class InvasiveSighting
  {
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    [Required]
    [MaxLength(200)]
    public string Species { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string Region { get; set; } = string.Empty;

    [Required]
    public double Latitude { get; set; }

    [Required]
    public double Longitude { get; set; }

    [MaxLength(200)]
    public string? Location { get; set; }

    public DateTime ObservationDate { get; set; } = DateTime.Now;

    // Données environnementales
    public double Temperature { get; set; }
    public double Humidity { get; set; }
    public double Rainfall { get; set; }
    public double DistanceToWater { get; set; }
    public double PopulationDensity { get; set; }
    public double AgriculturalActivity { get; set; }

    // Indique si la zone est déjà infestée
    public bool IsInfested { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
  }
}