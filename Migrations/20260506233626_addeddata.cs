using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace LC.Migrations
{
    /// <inheritdoc />
    public partial class addeddata : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "AdditionalTerms",
                table: "LCRequests",
                type: "nvarchar(1000)",
                maxLength: 1000,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "ApplicantAddress",
                table: "LCRequests",
                type: "nvarchar(500)",
                maxLength: 500,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "ApplicantContact",
                table: "LCRequests",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "BeneficiaryAddress",
                table: "LCRequests",
                type: "nvarchar(500)",
                maxLength: 500,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "BeneficiaryContact",
                table: "LCRequests",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<bool>(
                name: "BillOfLading",
                table: "LCRequests",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<bool>(
                name: "CertificateOfOrigin",
                table: "LCRequests",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<bool>(
                name: "CommercialInvoice",
                table: "LCRequests",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<DateTime>(
                name: "ExpiryDate",
                table: "LCRequests",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "GoodsDescription",
                table: "LCRequests",
                type: "nvarchar(1000)",
                maxLength: 1000,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<bool>(
                name: "InsuranceCertificate",
                table: "LCRequests",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<DateTime>(
                name: "IssueDate",
                table: "LCRequests",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "LCNumber",
                table: "LCRequests",
                type: "nvarchar(50)",
                maxLength: 50,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<bool>(
                name: "PackingList",
                table: "LCRequests",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<string>(
                name: "PaymentTerms",
                table: "LCRequests",
                type: "nvarchar(1000)",
                maxLength: 1000,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PortOfDischarge",
                table: "LCRequests",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PortOfLoading",
                table: "LCRequests",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<decimal>(
                name: "Quantity",
                table: "LCRequests",
                type: "decimal(18,2)",
                precision: 18,
                scale: 2,
                nullable: true);

            migrationBuilder.AddColumn<DateTime>(
                name: "ShipmentDate",
                table: "LCRequests",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Unit",
                table: "LCRequests",
                type: "nvarchar(50)",
                maxLength: 50,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<decimal>(
                name: "UnitPrice",
                table: "LCRequests",
                type: "decimal(18,2)",
                precision: 18,
                scale: 2,
                nullable: true);

            migrationBuilder.InsertData(
                table: "LCRequests",
                columns: new[] { "Id", "AdditionalTerms", "Amount", "ApplicantAddress", "ApplicantContact", "ApplicantName", "BeneficiaryAddress", "BeneficiaryContact", "BeneficiaryName", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "CreatedDate", "Currency", "ExpiryDate", "GoodsDescription", "InsuranceCertificate", "IssueDate", "LCNumber", "PackingList", "PaymentTerms", "PortOfDischarge", "PortOfLoading", "Quantity", "ShipmentDate", "Status", "Unit", "UnitPrice" },
                values: new object[,]
                {
                    { new Guid("0d8cc920-4645-4b34-96bc-1ce023db4178"), "", 51120.50m, "", "", "Apex Apparel Group", "", "", "Silk Road Textiles", false, false, false, new DateTime(2026, 3, 29, 11, 5, 0, 0, DateTimeKind.Utc), "USD", null, "", false, null, "", false, "", "", "", null, null, "Approved", "", null },
                    { new Guid("316d3c9f-48ab-4f7a-964a-5d6a4d2b4fe2"), "", 124000.00m, "", "", "Sapphire Chemicals", "", "", "Everest Industrial Co.", false, false, false, new DateTime(2026, 4, 1, 9, 0, 0, 0, DateTimeKind.Utc), "EUR", null, "", false, null, "", false, "", "", "", null, null, "Approved", "", null },
                    { new Guid("40b2fe0e-6d8c-4d5b-a1c7-13cc7a4e53a1"), "", 87500.00m, "", "", "Oceanic Traders Ltd", "", "", "Prime Steel Corporation", false, false, false, new DateTime(2026, 4, 20, 14, 18, 0, 0, DateTimeKind.Utc), "EUR", null, "", false, null, "", false, "", "", "", null, null, "Under Review", "", null },
                    { new Guid("5eaf4ed1-50b4-4dbc-ba9c-96956b9f0f8d"), "", 98000.00m, "", "", "Pacific Pharma Traders", "", "", "Global Med Supplies", false, false, false, new DateTime(2026, 4, 24, 10, 10, 0, 0, DateTimeKind.Utc), "USD", null, "", false, null, "", false, "", "", "", null, null, "Submitted", "", null },
                    { new Guid("7c4bdf60-2df3-49f2-9581-35091cbb549d"), "", 188250.00m, "", "", "Vertex Electronics", "", "", "Silicon Innovations Pte Ltd", false, false, false, new DateTime(2026, 3, 21, 12, 0, 0, 0, DateTimeKind.Utc), "USD", null, "", false, null, "", false, "", "", "", null, null, "Approved", "", null },
                    { new Guid("8ad55cd2-cf80-4d81-af14-2c6276a516ca"), "", 78450.00m, "", "", "Greenfield Foods", "", "", "Harvest Global Ltd", false, false, false, new DateTime(2026, 4, 27, 13, 35, 0, 0, DateTimeKind.Utc), "USD", null, "", false, null, "", false, "", "", "", null, null, "Submitted", "", null },
                    { new Guid("998b5c74-7f56-4c1d-b5ae-3bd7ed0bea21"), "", 142500.00m, "", "", "Global Tech Imports", "", "", "Continental Exports Ltd.", false, false, false, new DateTime(2026, 4, 18, 9, 32, 0, 0, DateTimeKind.Utc), "USD", null, "", false, null, "", false, "", "", "", null, null, "Submitted", "", null },
                    { new Guid("d2a2fbd4-4a9e-40c6-8d0f-1f9be7f8a3db"), "", 52000.00m, "", "", "Silk Road Logistics", "", "", "Eastgate Fabricators", false, false, false, new DateTime(2026, 3, 15, 15, 20, 0, 0, DateTimeKind.Utc), "USD", null, "", false, null, "", false, "", "", "", null, null, "Rejected", "", null },
                    { new Guid("d97c1314-2957-4ef8-8d6f-4b2b6dec0813"), "", 63700.75m, "", "", "Metro Foods International", "", "", "Harvest Supply Co.", false, false, false, new DateTime(2026, 4, 2, 16, 42, 0, 0, DateTimeKind.Utc), "USD", null, "", false, null, "", false, "", "", "", null, null, "Rejected", "", null },
                    { new Guid("f048624a-1f18-4b2a-a9b8-ce2cbddbb125"), "", 219450.00m, "", "", "Evergreen Machinery", "", "", "Precision Components GmbH", false, false, false, new DateTime(2026, 4, 14, 8, 20, 0, 0, DateTimeKind.Utc), "EUR", null, "", false, null, "", false, "", "", "", null, null, "Under Review", "", null }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("0d8cc920-4645-4b34-96bc-1ce023db4178"));

            migrationBuilder.DeleteData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("316d3c9f-48ab-4f7a-964a-5d6a4d2b4fe2"));

            migrationBuilder.DeleteData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("40b2fe0e-6d8c-4d5b-a1c7-13cc7a4e53a1"));

            migrationBuilder.DeleteData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("5eaf4ed1-50b4-4dbc-ba9c-96956b9f0f8d"));

            migrationBuilder.DeleteData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("7c4bdf60-2df3-49f2-9581-35091cbb549d"));

            migrationBuilder.DeleteData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("8ad55cd2-cf80-4d81-af14-2c6276a516ca"));

            migrationBuilder.DeleteData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("998b5c74-7f56-4c1d-b5ae-3bd7ed0bea21"));

            migrationBuilder.DeleteData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("d2a2fbd4-4a9e-40c6-8d0f-1f9be7f8a3db"));

            migrationBuilder.DeleteData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("d97c1314-2957-4ef8-8d6f-4b2b6dec0813"));

            migrationBuilder.DeleteData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("f048624a-1f18-4b2a-a9b8-ce2cbddbb125"));

            migrationBuilder.DropColumn(
                name: "AdditionalTerms",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "ApplicantAddress",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "ApplicantContact",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "BeneficiaryAddress",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "BeneficiaryContact",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "BillOfLading",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "CertificateOfOrigin",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "CommercialInvoice",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "ExpiryDate",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "GoodsDescription",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "InsuranceCertificate",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "IssueDate",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "LCNumber",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "PackingList",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "PaymentTerms",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "PortOfDischarge",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "PortOfLoading",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "Quantity",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "ShipmentDate",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "Unit",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "UnitPrice",
                table: "LCRequests");
        }
    }
}
