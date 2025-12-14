using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace InvasiveSpeciesAPI.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "InvasiveSightings",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Species = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Region = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Latitude = table.Column<double>(type: "double precision", nullable: false),
                    Longitude = table.Column<double>(type: "double precision", nullable: false),
                    Location = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true),
                    ObservationDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    Temperature = table.Column<double>(type: "double precision", nullable: false),
                    Humidity = table.Column<double>(type: "double precision", nullable: false),
                    Rainfall = table.Column<double>(type: "double precision", nullable: false),
                    DistanceToWater = table.Column<double>(type: "double precision", nullable: false),
                    PopulationDensity = table.Column<double>(type: "double precision", nullable: false),
                    AgriculturalActivity = table.Column<double>(type: "double precision", nullable: false),
                    IsInfested = table.Column<bool>(type: "boolean", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_InvasiveSightings", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_InvasiveSightings_ObservationDate",
                table: "InvasiveSightings",
                column: "ObservationDate");

            migrationBuilder.CreateIndex(
                name: "IX_InvasiveSightings_Region",
                table: "InvasiveSightings",
                column: "Region");

            migrationBuilder.CreateIndex(
                name: "IX_InvasiveSightings_Species",
                table: "InvasiveSightings",
                column: "Species");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "InvasiveSightings");
        }
    }
}
