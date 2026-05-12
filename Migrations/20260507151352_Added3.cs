using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace LC.Migrations
{
    /// <inheritdoc />
    public partial class Added3 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("316d3c9f-48ab-4f7a-964a-5d6a4d2b4fe2"));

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
                keyValue: new Guid("d2a2fbd4-4a9e-40c6-8d0f-1f9be7f8a3db"));

            migrationBuilder.AddColumn<string>(
                name: "AdvisingBank",
                table: "LCRequests",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "ApplicantReference",
                table: "LCRequests",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "AvailableWith",
                table: "LCRequests",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "ConfirmingBank",
                table: "LCRequests",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "CountryOfOrigin",
                table: "LCRequests",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<bool>(
                name: "InspectionCertificate",
                table: "LCRequests",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<string>(
                name: "InsuranceCoverageDetails",
                table: "LCRequests",
                type: "nvarchar(1000)",
                maxLength: 1000,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "IssuingBank",
                table: "LCRequests",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "LCType",
                table: "LCRequests",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<DateTime>(
                name: "LatestShipmentDate",
                table: "LCRequests",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "PartialShipmentAllowed",
                table: "LCRequests",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<string>(
                name: "PaymentInstructions",
                table: "LCRequests",
                type: "nvarchar(1000)",
                maxLength: 1000,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PlaceOfExpiry",
                table: "LCRequests",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PresentationDeadline",
                table: "LCRequests",
                type: "nvarchar(1000)",
                maxLength: 1000,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<bool>(
                name: "QualityCertificate",
                table: "LCRequests",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<string>(
                name: "ReimbursingBank",
                table: "LCRequests",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "ShipmentTerms",
                table: "LCRequests",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<bool>(
                name: "TransshipmentAllowed",
                table: "LCRequests",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.UpdateData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("0d8cc920-4645-4b34-96bc-1ce023db4178"),
                columns: new[] { "AdditionalTerms", "AdvisingBank", "ApplicantAddress", "ApplicantContact", "ApplicantReference", "AvailableWith", "BeneficiaryAddress", "BeneficiaryContact", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "ConfirmingBank", "CountryOfOrigin", "ExpiryDate", "GoodsDescription", "InspectionCertificate", "InsuranceCoverageDetails", "IssueDate", "IssuingBank", "LCNumber", "LCType", "LatestShipmentDate", "PackingList", "PartialShipmentAllowed", "PaymentInstructions", "PaymentTerms", "PlaceOfExpiry", "PortOfDischarge", "PortOfLoading", "PresentationDeadline", "QualityCertificate", "Quantity", "ReimbursingBank", "ShipmentDate", "ShipmentTerms", "TransshipmentAllowed", "Unit", "UnitPrice" },
                values: new object[] { "Eco-friendly certification required", "", "555 Fashion District, Los Angeles, CA 90013", "orders@apexapparel.com", "", "", "987 Textile Park, Mumbai, India 400001", "export@silkroadtextiles.in", true, true, true, "", "", new DateTime(2026, 5, 25, 0, 0, 0, 0, DateTimeKind.Unspecified), "Cotton fabrics and textile materials", false, "", new DateTime(2026, 3, 25, 0, 0, 0, 0, DateTimeKind.Unspecified), "", "LC2026003", "", null, true, false, "", "100% at sight", "", "Los Angeles, USA", "Mumbai, India", "", false, 2500m, "", new DateTime(2026, 4, 10, 0, 0, 0, 0, DateTimeKind.Unspecified), "", false, "meters", 20.45m });

            migrationBuilder.UpdateData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("40b2fe0e-6d8c-4d5b-a1c7-13cc7a4e53a1"),
                columns: new[] { "AdditionalTerms", "AdvisingBank", "ApplicantAddress", "ApplicantContact", "ApplicantReference", "AvailableWith", "BeneficiaryAddress", "BeneficiaryContact", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "ConfirmingBank", "CountryOfOrigin", "ExpiryDate", "GoodsDescription", "InspectionCertificate", "InsuranceCertificate", "InsuranceCoverageDetails", "IssueDate", "IssuingBank", "LCNumber", "LCType", "LatestShipmentDate", "PackingList", "PartialShipmentAllowed", "PaymentInstructions", "PaymentTerms", "PlaceOfExpiry", "PortOfDischarge", "PortOfLoading", "PresentationDeadline", "QualityCertificate", "Quantity", "ReimbursingBank", "ShipmentDate", "ShipmentTerms", "TransshipmentAllowed", "Unit", "UnitPrice" },
                values: new object[] { "Quality inspection required before shipment", "", "789 Ocean Blvd, Sydney, NSW 2000", "traders@oceanic.com.au", "", "", "321 Industrial Rd, Tokyo, Japan 100-0001", "sales@primesteel.jp", true, true, true, "", "", new DateTime(2026, 6, 20, 0, 0, 0, 0, DateTimeKind.Unspecified), "High-grade steel sheets and coils", false, true, "", new DateTime(2026, 4, 20, 0, 0, 0, 0, DateTimeKind.Unspecified), "", "LC2026002", "", null, true, false, "", "90% at sight, 10% against delivery", "", "Sydney, Australia", "Tokyo, Japan", "", false, 500m, "", new DateTime(2026, 5, 15, 0, 0, 0, 0, DateTimeKind.Unspecified), "", false, "tons", 175.00m });

            migrationBuilder.UpdateData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("5eaf4ed1-50b4-4dbc-ba9c-96956b9f0f8d"),
                columns: new[] { "AdditionalTerms", "AdvisingBank", "ApplicantAddress", "ApplicantContact", "ApplicantReference", "AvailableWith", "BeneficiaryAddress", "BeneficiaryContact", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "ConfirmingBank", "CountryOfOrigin", "CreatedDate", "ExpiryDate", "GoodsDescription", "InspectionCertificate", "InsuranceCertificate", "InsuranceCoverageDetails", "IssueDate", "IssuingBank", "LCNumber", "LCType", "LatestShipmentDate", "PackingList", "PartialShipmentAllowed", "PaymentInstructions", "PaymentTerms", "PlaceOfExpiry", "PortOfDischarge", "PortOfLoading", "PresentationDeadline", "QualityCertificate", "Quantity", "ReimbursingBank", "ShipmentDate", "ShipmentTerms", "Status", "TransshipmentAllowed", "Unit", "UnitPrice" },
                values: new object[] { "Regulatory approvals and certificates required", "", "999 Health Center, San Francisco, CA 94102", "orders@pacificpharma.com", "", "", "111 Medical Plaza, Singapore 238839", "export@globalmedsupplies.sg", true, true, true, "", "", new DateTime(2026, 4, 2, 16, 42, 0, 0, DateTimeKind.Utc), new DateTime(2026, 6, 5, 0, 0, 0, 0, DateTimeKind.Unspecified), "Pharmaceutical raw materials and medical supplies", false, true, "", new DateTime(2026, 4, 5, 0, 0, 0, 0, DateTimeKind.Unspecified), "", "LC2026006", "", null, true, false, "", "100% at sight", "", "San Francisco, USA", "Singapore", "", false, 2000m, "", new DateTime(2026, 4, 25, 0, 0, 0, 0, DateTimeKind.Unspecified), "", "Approved", false, "units", 49.00m });

            migrationBuilder.UpdateData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("998b5c74-7f56-4c1d-b5ae-3bd7ed0bea21"),
                columns: new[] { "AdditionalTerms", "AdvisingBank", "ApplicantAddress", "ApplicantContact", "ApplicantReference", "AvailableWith", "BeneficiaryAddress", "BeneficiaryContact", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "ConfirmingBank", "CountryOfOrigin", "ExpiryDate", "GoodsDescription", "InspectionCertificate", "InsuranceCoverageDetails", "IssueDate", "IssuingBank", "LCNumber", "LCType", "LatestShipmentDate", "PackingList", "PartialShipmentAllowed", "PaymentInstructions", "PaymentTerms", "PlaceOfExpiry", "PortOfDischarge", "PortOfLoading", "PresentationDeadline", "QualityCertificate", "Quantity", "ReimbursingBank", "ShipmentDate", "ShipmentTerms", "TransshipmentAllowed", "Unit", "UnitPrice" },
                values: new object[] { "Documents must be presented within 21 days", "", "123 Business Ave, New York, NY 10001", "contact@globaltech.com", "", "", "456 Trade St, London, UK EC1A 1BB", "info@continentalexports.co.uk", true, true, true, "", "", new DateTime(2026, 7, 15, 0, 0, 0, 0, DateTimeKind.Unspecified), "Electronic components and circuit boards", false, "", new DateTime(2026, 4, 15, 0, 0, 0, 0, DateTimeKind.Unspecified), "", "LC2026001", "", null, true, false, "", "100% at sight", "", "New York, USA", "Shanghai, China", "", false, 1000m, "", new DateTime(2026, 5, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "", false, "pieces", 142.50m });

            migrationBuilder.UpdateData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("d97c1314-2957-4ef8-8d6f-4b2b6dec0813"),
                columns: new[] { "AdditionalTerms", "AdvisingBank", "ApplicantAddress", "ApplicantContact", "ApplicantReference", "AvailableWith", "BeneficiaryAddress", "BeneficiaryContact", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "ConfirmingBank", "CountryOfOrigin", "ExpiryDate", "GoodsDescription", "InspectionCertificate", "InsuranceCertificate", "InsuranceCoverageDetails", "IssueDate", "IssuingBank", "LCNumber", "LCType", "LatestShipmentDate", "PackingList", "PartialShipmentAllowed", "PaymentInstructions", "PaymentTerms", "PlaceOfExpiry", "PortOfDischarge", "PortOfLoading", "PresentationDeadline", "QualityCertificate", "Quantity", "ReimbursingBank", "ShipmentDate", "ShipmentTerms", "TransshipmentAllowed", "Unit", "UnitPrice" },
                values: new object[] { "Organic certification and phytosanitary certificate required", "", "222 Food Plaza, Chicago, IL 60601", "imports@metrofoods.com", "", "", "444 Farm Road, Sao Paulo, Brazil 01310-100", "sales@harvestsupply.com.br", true, true, true, "", "", new DateTime(2026, 6, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "Organic coffee beans and specialty grains", false, true, "", new DateTime(2026, 4, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "", "LC2026004", "", null, true, false, "", "100% at sight", "", "Chicago, USA", "Santos, Brazil", "", false, 15000m, "", new DateTime(2026, 4, 20, 0, 0, 0, 0, DateTimeKind.Unspecified), "", false, "kg", 4.25m });

            migrationBuilder.UpdateData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("f048624a-1f18-4b2a-a9b8-ce2cbddbb125"),
                columns: new[] { "AdditionalTerms", "AdvisingBank", "ApplicantAddress", "ApplicantContact", "ApplicantReference", "AvailableWith", "BeneficiaryAddress", "BeneficiaryContact", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "ConfirmingBank", "CountryOfOrigin", "ExpiryDate", "GoodsDescription", "InspectionCertificate", "InsuranceCertificate", "InsuranceCoverageDetails", "IssueDate", "IssuingBank", "LCNumber", "LCType", "LatestShipmentDate", "PackingList", "PartialShipmentAllowed", "PaymentInstructions", "PaymentTerms", "PlaceOfExpiry", "PortOfDischarge", "PortOfLoading", "PresentationDeadline", "QualityCertificate", "Quantity", "ReimbursingBank", "ShipmentDate", "ShipmentTerms", "TransshipmentAllowed", "Unit", "UnitPrice" },
                values: new object[] { "Technical specifications must be provided", "", "777 Industrial Park, Detroit, MI 48201", "procurement@evergreenmachinery.com", "", "", "888 Engineering Strasse, Munich, Germany 80331", "export@precisioncomponents.de", true, true, true, "", "", new DateTime(2026, 7, 10, 0, 0, 0, 0, DateTimeKind.Unspecified), "Industrial machinery parts and components", false, true, "", new DateTime(2026, 4, 10, 0, 0, 0, 0, DateTimeKind.Unspecified), "", "LC2026005", "", null, true, false, "", "50% advance, 50% at sight", "", "Detroit, USA", "Hamburg, Germany", "", false, 75m, "", new DateTime(2026, 5, 5, 0, 0, 0, 0, DateTimeKind.Unspecified), "", false, "sets", 2926.00m });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "AdvisingBank",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "ApplicantReference",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "AvailableWith",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "ConfirmingBank",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "CountryOfOrigin",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "InspectionCertificate",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "InsuranceCoverageDetails",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "IssuingBank",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "LCType",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "LatestShipmentDate",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "PartialShipmentAllowed",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "PaymentInstructions",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "PlaceOfExpiry",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "PresentationDeadline",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "QualityCertificate",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "ReimbursingBank",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "ShipmentTerms",
                table: "LCRequests");

            migrationBuilder.DropColumn(
                name: "TransshipmentAllowed",
                table: "LCRequests");

            migrationBuilder.UpdateData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("0d8cc920-4645-4b34-96bc-1ce023db4178"),
                columns: new[] { "AdditionalTerms", "ApplicantAddress", "ApplicantContact", "BeneficiaryAddress", "BeneficiaryContact", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "ExpiryDate", "GoodsDescription", "IssueDate", "LCNumber", "PackingList", "PaymentTerms", "PortOfDischarge", "PortOfLoading", "Quantity", "ShipmentDate", "Unit", "UnitPrice" },
                values: new object[] { "", "", "", "", "", false, false, false, null, "", null, "", false, "", "", "", null, null, "", null });

            migrationBuilder.UpdateData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("40b2fe0e-6d8c-4d5b-a1c7-13cc7a4e53a1"),
                columns: new[] { "AdditionalTerms", "ApplicantAddress", "ApplicantContact", "BeneficiaryAddress", "BeneficiaryContact", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "ExpiryDate", "GoodsDescription", "InsuranceCertificate", "IssueDate", "LCNumber", "PackingList", "PaymentTerms", "PortOfDischarge", "PortOfLoading", "Quantity", "ShipmentDate", "Unit", "UnitPrice" },
                values: new object[] { "", "", "", "", "", false, false, false, null, "", false, null, "", false, "", "", "", null, null, "", null });

            migrationBuilder.UpdateData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("5eaf4ed1-50b4-4dbc-ba9c-96956b9f0f8d"),
                columns: new[] { "AdditionalTerms", "ApplicantAddress", "ApplicantContact", "BeneficiaryAddress", "BeneficiaryContact", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "CreatedDate", "ExpiryDate", "GoodsDescription", "InsuranceCertificate", "IssueDate", "LCNumber", "PackingList", "PaymentTerms", "PortOfDischarge", "PortOfLoading", "Quantity", "ShipmentDate", "Status", "Unit", "UnitPrice" },
                values: new object[] { "", "", "", "", "", false, false, false, new DateTime(2026, 4, 24, 10, 10, 0, 0, DateTimeKind.Utc), null, "", false, null, "", false, "", "", "", null, null, "Submitted", "", null });

            migrationBuilder.UpdateData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("998b5c74-7f56-4c1d-b5ae-3bd7ed0bea21"),
                columns: new[] { "AdditionalTerms", "ApplicantAddress", "ApplicantContact", "BeneficiaryAddress", "BeneficiaryContact", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "ExpiryDate", "GoodsDescription", "IssueDate", "LCNumber", "PackingList", "PaymentTerms", "PortOfDischarge", "PortOfLoading", "Quantity", "ShipmentDate", "Unit", "UnitPrice" },
                values: new object[] { "", "", "", "", "", false, false, false, null, "", null, "", false, "", "", "", null, null, "", null });

            migrationBuilder.UpdateData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("d97c1314-2957-4ef8-8d6f-4b2b6dec0813"),
                columns: new[] { "AdditionalTerms", "ApplicantAddress", "ApplicantContact", "BeneficiaryAddress", "BeneficiaryContact", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "ExpiryDate", "GoodsDescription", "InsuranceCertificate", "IssueDate", "LCNumber", "PackingList", "PaymentTerms", "PortOfDischarge", "PortOfLoading", "Quantity", "ShipmentDate", "Unit", "UnitPrice" },
                values: new object[] { "", "", "", "", "", false, false, false, null, "", false, null, "", false, "", "", "", null, null, "", null });

            migrationBuilder.UpdateData(
                table: "LCRequests",
                keyColumn: "Id",
                keyValue: new Guid("f048624a-1f18-4b2a-a9b8-ce2cbddbb125"),
                columns: new[] { "AdditionalTerms", "ApplicantAddress", "ApplicantContact", "BeneficiaryAddress", "BeneficiaryContact", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "ExpiryDate", "GoodsDescription", "InsuranceCertificate", "IssueDate", "LCNumber", "PackingList", "PaymentTerms", "PortOfDischarge", "PortOfLoading", "Quantity", "ShipmentDate", "Unit", "UnitPrice" },
                values: new object[] { "", "", "", "", "", false, false, false, null, "", false, null, "", false, "", "", "", null, null, "", null });

            migrationBuilder.InsertData(
                table: "LCRequests",
                columns: new[] { "Id", "AdditionalTerms", "Amount", "ApplicantAddress", "ApplicantContact", "ApplicantName", "BeneficiaryAddress", "BeneficiaryContact", "BeneficiaryName", "BillOfLading", "CertificateOfOrigin", "CommercialInvoice", "CreatedDate", "Currency", "ExpiryDate", "GoodsDescription", "InsuranceCertificate", "IssueDate", "LCNumber", "PackingList", "PaymentTerms", "PortOfDischarge", "PortOfLoading", "Quantity", "ShipmentDate", "Status", "Unit", "UnitPrice" },
                values: new object[,]
                {
                    { new Guid("316d3c9f-48ab-4f7a-964a-5d6a4d2b4fe2"), "", 124000.00m, "", "", "Sapphire Chemicals", "", "", "Everest Industrial Co.", false, false, false, new DateTime(2026, 4, 1, 9, 0, 0, 0, DateTimeKind.Utc), "EUR", null, "", false, null, "", false, "", "", "", null, null, "Approved", "", null },
                    { new Guid("7c4bdf60-2df3-49f2-9581-35091cbb549d"), "", 188250.00m, "", "", "Vertex Electronics", "", "", "Silicon Innovations Pte Ltd", false, false, false, new DateTime(2026, 3, 21, 12, 0, 0, 0, DateTimeKind.Utc), "USD", null, "", false, null, "", false, "", "", "", null, null, "Approved", "", null },
                    { new Guid("8ad55cd2-cf80-4d81-af14-2c6276a516ca"), "", 78450.00m, "", "", "Greenfield Foods", "", "", "Harvest Global Ltd", false, false, false, new DateTime(2026, 4, 27, 13, 35, 0, 0, DateTimeKind.Utc), "USD", null, "", false, null, "", false, "", "", "", null, null, "Submitted", "", null },
                    { new Guid("d2a2fbd4-4a9e-40c6-8d0f-1f9be7f8a3db"), "", 52000.00m, "", "", "Silk Road Logistics", "", "", "Eastgate Fabricators", false, false, false, new DateTime(2026, 3, 15, 15, 20, 0, 0, DateTimeKind.Utc), "USD", null, "", false, null, "", false, "", "", "", null, null, "Rejected", "", null }
                });
        }
    }
}
