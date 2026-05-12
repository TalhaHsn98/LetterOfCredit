using LC.Models;
using Microsoft.EntityFrameworkCore;

namespace LC.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<LCRequest> LCRequests { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<LCRequest>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.ApplicantName)
                .IsRequired()
                .HasMaxLength(200);

            entity.Property(e => e.BeneficiaryName)
                .IsRequired()
                .HasMaxLength(200);

            entity.Property(e => e.Amount)
                .IsRequired()
                .HasPrecision(18, 2);

            entity.Property(e => e.Currency)
                .IsRequired()
                .HasMaxLength(3);

            entity.Property(e => e.Status)
                .IsRequired()
                .HasMaxLength(50);

            entity.Property(e => e.CreatedDate)
                .IsRequired();

            entity.HasData(
                new LCRequest
                {
                    Id = Guid.Parse("998b5c74-7f56-4c1d-b5ae-3bd7ed0bea21"),
                    ApplicantName = "Global Tech Imports",
                    ApplicantAddress = "123 Business Ave, New York, NY 10001",
                    ApplicantContact = "contact@globaltech.com",
                    BeneficiaryName = "Continental Exports Ltd.",
                    BeneficiaryAddress = "456 Trade St, London, UK EC1A 1BB",
                    BeneficiaryContact = "info@continentalexports.co.uk",
                    Amount = 142500.00m,
                    Currency = "USD",
                    LCNumber = "LC2026001",
                    IssueDate = new DateTime(2026, 4, 15),
                    ExpiryDate = new DateTime(2026, 7, 15),
                    GoodsDescription = "Electronic components and circuit boards",
                    Quantity = 1000,
                    Unit = "pieces",
                    UnitPrice = 142.50m,
                    PortOfLoading = "Shanghai, China",
                    PortOfDischarge = "New York, USA",
                    ShipmentDate = new DateTime(2026, 5, 1),
                    CommercialInvoice = true,
                    BillOfLading = true,
                    CertificateOfOrigin = true,
                    InsuranceCertificate = false,
                    PackingList = true,
                    PaymentTerms = "100% at sight",
                    AdditionalTerms = "Documents must be presented within 21 days",
                    Status = "Submitted",
                    CreatedDate = new DateTime(2026, 4, 18, 9, 32, 0, DateTimeKind.Utc)
                },
                new LCRequest
                {
                    Id = Guid.Parse("40b2fe0e-6d8c-4d5b-a1c7-13cc7a4e53a1"),
                    ApplicantName = "Oceanic Traders Ltd",
                    ApplicantAddress = "789 Ocean Blvd, Sydney, NSW 2000",
                    ApplicantContact = "traders@oceanic.com.au",
                    BeneficiaryName = "Prime Steel Corporation",
                    BeneficiaryAddress = "321 Industrial Rd, Tokyo, Japan 100-0001",
                    BeneficiaryContact = "sales@primesteel.jp",
                    Amount = 87500.00m,
                    Currency = "EUR",
                    LCNumber = "LC2026002",
                    IssueDate = new DateTime(2026, 4, 20),
                    ExpiryDate = new DateTime(2026, 6, 20),
                    GoodsDescription = "High-grade steel sheets and coils",
                    Quantity = 500,
                    Unit = "tons",
                    UnitPrice = 175.00m,
                    PortOfLoading = "Tokyo, Japan",
                    PortOfDischarge = "Sydney, Australia",
                    ShipmentDate = new DateTime(2026, 5, 15),
                    CommercialInvoice = true,
                    BillOfLading = true,
                    CertificateOfOrigin = true,
                    InsuranceCertificate = true,
                    PackingList = true,
                    PaymentTerms = "90% at sight, 10% against delivery",
                    AdditionalTerms = "Quality inspection required before shipment",
                    Status = "Under Review",
                    CreatedDate = new DateTime(2026, 4, 20, 14, 18, 0, DateTimeKind.Utc)
                },
                new LCRequest
                {
                    Id = Guid.Parse("0d8cc920-4645-4b34-96bc-1ce023db4178"),
                    ApplicantName = "Apex Apparel Group",
                    ApplicantAddress = "555 Fashion District, Los Angeles, CA 90013",
                    ApplicantContact = "orders@apexapparel.com",
                    BeneficiaryName = "Silk Road Textiles",
                    BeneficiaryAddress = "987 Textile Park, Mumbai, India 400001",
                    BeneficiaryContact = "export@silkroadtextiles.in",
                    Amount = 51120.50m,
                    Currency = "USD",
                    LCNumber = "LC2026003",
                    IssueDate = new DateTime(2026, 3, 25),
                    ExpiryDate = new DateTime(2026, 5, 25),
                    GoodsDescription = "Cotton fabrics and textile materials",
                    Quantity = 2500,
                    Unit = "meters",
                    UnitPrice = 20.45m,
                    PortOfLoading = "Mumbai, India",
                    PortOfDischarge = "Los Angeles, USA",
                    ShipmentDate = new DateTime(2026, 4, 10),
                    CommercialInvoice = true,
                    BillOfLading = true,
                    CertificateOfOrigin = true,
                    InsuranceCertificate = false,
                    PackingList = true,
                    PaymentTerms = "100% at sight",
                    AdditionalTerms = "Eco-friendly certification required",
                    Status = "Approved",
                    CreatedDate = new DateTime(2026, 3, 29, 11, 5, 0, DateTimeKind.Utc)
                },
                new LCRequest
                {
                    Id = Guid.Parse("d97c1314-2957-4ef8-8d6f-4b2b6dec0813"),
                    ApplicantName = "Metro Foods International",
                    ApplicantAddress = "222 Food Plaza, Chicago, IL 60601",
                    ApplicantContact = "imports@metrofoods.com",
                    BeneficiaryName = "Harvest Supply Co.",
                    BeneficiaryAddress = "444 Farm Road, Sao Paulo, Brazil 01310-100",
                    BeneficiaryContact = "sales@harvestsupply.com.br",
                    Amount = 63700.75m,
                    Currency = "USD",
                    LCNumber = "LC2026004",
                    IssueDate = new DateTime(2026, 4, 1),
                    ExpiryDate = new DateTime(2026, 6, 1),
                    GoodsDescription = "Organic coffee beans and specialty grains",
                    Quantity = 15000,
                    Unit = "kg",
                    UnitPrice = 4.25m,
                    PortOfLoading = "Santos, Brazil",
                    PortOfDischarge = "Chicago, USA",
                    ShipmentDate = new DateTime(2026, 4, 20),
                    CommercialInvoice = true,
                    BillOfLading = true,
                    CertificateOfOrigin = true,
                    InsuranceCertificate = true,
                    PackingList = true,
                    PaymentTerms = "100% at sight",
                    AdditionalTerms = "Organic certification and phytosanitary certificate required",
                    Status = "Rejected",
                    CreatedDate = new DateTime(2026, 4, 2, 16, 42, 0, DateTimeKind.Utc)
                },
                new LCRequest
                {
                    Id = Guid.Parse("f048624a-1f18-4b2a-a9b8-ce2cbddbb125"),
                    ApplicantName = "Evergreen Machinery",
                    ApplicantAddress = "777 Industrial Park, Detroit, MI 48201",
                    ApplicantContact = "procurement@evergreenmachinery.com",
                    BeneficiaryName = "Precision Components GmbH",
                    BeneficiaryAddress = "888 Engineering Strasse, Munich, Germany 80331",
                    BeneficiaryContact = "export@precisioncomponents.de",
                    Amount = 219450.00m,
                    Currency = "EUR",
                    LCNumber = "LC2026005",
                    IssueDate = new DateTime(2026, 4, 10),
                    ExpiryDate = new DateTime(2026, 7, 10),
                    GoodsDescription = "Industrial machinery parts and components",
                    Quantity = 75,
                    Unit = "sets",
                    UnitPrice = 2926.00m,
                    PortOfLoading = "Hamburg, Germany",
                    PortOfDischarge = "Detroit, USA",
                    ShipmentDate = new DateTime(2026, 5, 5),
                    CommercialInvoice = true,
                    BillOfLading = true,
                    CertificateOfOrigin = true,
                    InsuranceCertificate = true,
                    PackingList = true,
                    PaymentTerms = "50% advance, 50% at sight",
                    AdditionalTerms = "Technical specifications must be provided",
                    Status = "Under Review",
                    CreatedDate = new DateTime(2026, 4, 14, 8, 20, 0, DateTimeKind.Utc)
                },
                new LCRequest
                {
                    Id = Guid.Parse("5eaf4ed1-50b4-4dbc-ba9c-96956b9f0f8d"),
                    ApplicantName = "Pacific Pharma Traders",
                    ApplicantAddress = "999 Health Center, San Francisco, CA 94102",
                    ApplicantContact = "orders@pacificpharma.com",
                    BeneficiaryName = "Global Med Supplies",
                    BeneficiaryAddress = "111 Medical Plaza, Singapore 238839",
                    BeneficiaryContact = "export@globalmedsupplies.sg",
                    Amount = 98000.00m,
                    Currency = "USD",
                    LCNumber = "LC2026006",
                    IssueDate = new DateTime(2026, 4, 5),
                    ExpiryDate = new DateTime(2026, 6, 5),
                    GoodsDescription = "Pharmaceutical raw materials and medical supplies",
                    Quantity = 2000,
                    Unit = "units",
                    UnitPrice = 49.00m,
                    PortOfLoading = "Singapore",
                    PortOfDischarge = "San Francisco, USA",
                    ShipmentDate = new DateTime(2026, 4, 25),
                    CommercialInvoice = true,
                    BillOfLading = true,
                    CertificateOfOrigin = true,
                    InsuranceCertificate = true,
                    PackingList = true,
                    PaymentTerms = "100% at sight",
                    AdditionalTerms = "Regulatory approvals and certificates required",
                    Status = "Approved",
                    CreatedDate = new DateTime(2026, 4, 2, 16, 42, 0, DateTimeKind.Utc)
                }
            );
        });

        base.OnModelCreating(modelBuilder);
    }
}