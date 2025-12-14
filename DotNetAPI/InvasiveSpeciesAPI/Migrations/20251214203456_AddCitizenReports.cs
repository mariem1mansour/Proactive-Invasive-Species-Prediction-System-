using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace InvasiveSpeciesAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddCitizenReports : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "CitizenReports",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    SpeciesName = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Description = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    Latitude = table.Column<double>(type: "double precision", nullable: false),
                    Longitude = table.Column<double>(type: "double precision", nullable: false),
                    Region = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    LocationDetails = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true),
                    ObservationDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    ReporterName = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    ReporterPhone = table.Column<string>(type: "character varying(15)", maxLength: 15, nullable: true),
                    ReporterEmail = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    PhotoBase64 = table.Column<string>(type: "text", nullable: true),
                    PhotoFormat = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    IsValidated = table.Column<bool>(type: "boolean", nullable: false),
                    Status = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    AdminNotes = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    ValidatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    ValidatedBy = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    PriorityLevel = table.Column<int>(type: "integer", nullable: false),
                    ViewCount = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CitizenReports", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_CitizenReports_IsValidated",
                table: "CitizenReports",
                column: "IsValidated");

            migrationBuilder.CreateIndex(
                name: "IX_CitizenReports_ObservationDate",
                table: "CitizenReports",
                column: "ObservationDate");

            migrationBuilder.CreateIndex(
                name: "IX_CitizenReports_PriorityLevel",
                table: "CitizenReports",
                column: "PriorityLevel");

            migrationBuilder.CreateIndex(
                name: "IX_CitizenReports_Region",
                table: "CitizenReports",
                column: "Region");

            migrationBuilder.CreateIndex(
                name: "IX_CitizenReports_SpeciesName",
                table: "CitizenReports",
                column: "SpeciesName");

            migrationBuilder.CreateIndex(
                name: "IX_CitizenReports_Status",
                table: "CitizenReports",
                column: "Status");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "CitizenReports");
        }
    }
}
