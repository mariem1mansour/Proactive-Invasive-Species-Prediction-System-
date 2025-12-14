using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace InvasiveSpeciesAPI.Models
{
  /// <summary>
  /// Représente un signalement citoyen d'espèce invasive
  /// </summary>
  public class CitizenReport
  {
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    // Informations sur l'observation
    [Required]
    [MaxLength(200)]
    public string SpeciesName { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Description { get; set; }

    [Required]
    public double Latitude { get; set; }

    [Required]
    public double Longitude { get; set; }

    [Required]
    [MaxLength(100)]
    public string Region { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? LocationDetails { get; set; }

    public DateTime ObservationDate { get; set; } = DateTime.Now;

    // Informations sur le signalant
    [Required]
    [MaxLength(100)]
    public string ReporterName { get; set; } = string.Empty;

    [MaxLength(15)]
    public string? ReporterPhone { get; set; }

    [EmailAddress]
    [MaxLength(100)]
    public string? ReporterEmail { get; set; }

    // Photo de l'observation (stockée en base64)
    public string? PhotoBase64 { get; set; }

    [MaxLength(50)]
    public string? PhotoFormat { get; set; }

    // Validation et statut
    public bool IsValidated { get; set; } = false;

    [MaxLength(50)]
    public string Status { get; set; } = "En attente"; // En attente, Validé, Rejeté, En cours

    [MaxLength(500)]
    public string? AdminNotes { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime? ValidatedAt { get; set; }

    [MaxLength(100)]
    public string? ValidatedBy { get; set; }

    // Niveau de priorité (calculé automatiquement)
    public int PriorityLevel { get; set; } = 1; // 1=Faible, 2=Moyen, 3=Élevé, 4=Urgent

    // Statistiques
    public int ViewCount { get; set; } = 0;
  }
}