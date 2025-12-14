using Microsoft.EntityFrameworkCore;
using InvasiveSpeciesAPI.Data;
using InvasiveSpeciesAPI.Services;

Console.WriteLine("🚀 Démarrage de l'application...");

var builder = WebApplication.CreateBuilder(args);

// Configuration des services
Console.WriteLine("🔧 Configuration des services...");

// Ajouter les contrôleurs
builder.Services.AddControllers();

// Configurer PostgreSQL avec Entity Framework Core
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
Console.WriteLine($"📊 Connexion à la BD: {connectionString?.Split("Password=")[0]}...");

builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseNpgsql(connectionString));

// Ajouter les HttpClients pour les services
builder.Services.AddHttpClient<MlPredictionService>();
builder.Services.AddHttpClient<SatelliteService>();

// Configurer Swagger/OpenAPI
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configurer CORS pour permettre les requêtes depuis le frontend
builder.Services.AddCors(options =>
{
  options.AddPolicy("AllowAll", policy =>
  {
    policy.AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader();
  });
});

Console.WriteLine("✅ Services configurés");

var app = builder.Build();

Console.WriteLine("🔧 Configuration du pipeline HTTP...");

// Configurer le pipeline HTTP
if (app.Environment.IsDevelopment())
{
  app.UseSwagger();
  app.UseSwaggerUI();
  Console.WriteLine("📚 Swagger activé: https://localhost:7001/swagger");
}

app.UseHttpsRedirection();

// Activer CORS
app.UseCors("AllowAll");

app.UseAuthorization();

app.MapControllers();

Console.WriteLine("✅ Pipeline HTTP configuré");

// Créer la base de données si elle n'existe pas
using (var scope = app.Services.CreateScope())
{
  var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

  try
  {
    Console.WriteLine("🔍 Vérification de la base de données...");
    context.Database.EnsureCreated();
    Console.WriteLine("✅ Base de données prête");

    // Ajouter des données de test si la table est vide
    if (!context.InvasiveSightings.Any())
    {
      Console.WriteLine("📝 Ajout de données de test...");

      context.InvasiveSightings.AddRange(
          new InvasiveSpeciesAPI.Models.InvasiveSighting
          {
            Species = "Ambrosia artemisiifolia",
            Region = "Sousse",
            Latitude = 35.8285,
            Longitude = 10.6405,
            Location = "Zone agricole Nord",
            ObservationDate = DateTime.Now.AddMonths(-3),
            Temperature = 28.5,
            Humidity = 65,
            Rainfall = 45,
            DistanceToWater = 2.5,
            PopulationDensity = 850,
            AgriculturalActivity = 0.8,
            IsInfested = true
          },
          new InvasiveSpeciesAPI.Models.InvasiveSighting
          {
            Species = "Ambrosia artemisiifolia",
            Region = "Sousse",
            Latitude = 35.8195,
            Longitude = 10.6285,
            Location = "Parc urbain Centre",
            ObservationDate = DateTime.Now.AddMonths(-2),
            Temperature = 26.0,
            Humidity = 70,
            Rainfall = 52,
            DistanceToWater = 1.2,
            PopulationDensity = 2300,
            AgriculturalActivity = 0.3,
            IsInfested = true
          },
          new InvasiveSpeciesAPI.Models.InvasiveSighting
          {
            Species = "Ambrosia artemisiifolia",
            Region = "Sousse",
            Latitude = 35.8350,
            Longitude = 10.6500,
            Location = "Zone côtière Est",
            ObservationDate = DateTime.Now.AddMonths(-1),
            Temperature = 30.0,
            Humidity = 75,
            Rainfall = 35,
            DistanceToWater = 0.5,
            PopulationDensity = 1200,
            AgriculturalActivity = 0.5,
            IsInfested = true
          }
      );

      context.SaveChanges();
      Console.WriteLine("✅ Données de test ajoutées");
    }
  }
  catch (Exception ex)
  {
    Console.WriteLine($"❌ Erreur BD: {ex.Message}");
  }
}

Console.WriteLine("🎉 Application prête!");
// Console.WriteLine("🌐 API accessible sur: https://localhost:7001");
// Console.WriteLine("📚 Documentation Swagger: https://localhost:7001/swagger");

app.Run();