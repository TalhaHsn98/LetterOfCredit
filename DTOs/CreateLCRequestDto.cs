using System.ComponentModel.DataAnnotations;

namespace LC.DTOs;

public class CreateLCRequestDto
{
    // Applicant Details
    [Required]
    [MaxLength(200)]
    public string ApplicantName { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? ApplicantAddress { get; set; }

    [MaxLength(100)]
    public string? ApplicantContact { get; set; }

    [MaxLength(200)]
    public string? ApplicantReference { get; set; }

    // Beneficiary Details
    [Required]
    [MaxLength(200)]
    public string BeneficiaryName { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? BeneficiaryAddress { get; set; }

    [MaxLength(100)]
    public string? BeneficiaryContact { get; set; }

    // Banking Details
    [MaxLength(200)]
    public string? IssuingBank { get; set; }

    [MaxLength(200)]
    public string? AdvisingBank { get; set; }

    [MaxLength(200)]
    public string? ConfirmingBank { get; set; }

    [MaxLength(200)]
    public string? ReimbursingBank { get; set; }

    [MaxLength(100)]
    public string? LCType { get; set; }

    [MaxLength(100)]
    public string? AvailableWith { get; set; }

    [MaxLength(100)]
    public string? ShipmentTerms { get; set; }

    [MaxLength(200)]
    public string? PlaceOfExpiry { get; set; }

    public DateTime? LatestShipmentDate { get; set; }

    public bool PartialShipmentAllowed { get; set; }

    public bool TransshipmentAllowed { get; set; }

    // LC Details
    [Required]
    public decimal Amount { get; set; }

    [Required]
    [MaxLength(3)]
    public string Currency { get; set; } = string.Empty;

    [MaxLength(50)]
    public string? LCNumber { get; set; }

    public DateTime? IssueDate { get; set; }

    public DateTime? ExpiryDate { get; set; }

    // Goods Details
    [MaxLength(1000)]
    public string? GoodsDescription { get; set; }

    public decimal? Quantity { get; set; }

    [MaxLength(50)]
    public string? Unit { get; set; }

    public decimal? UnitPrice { get; set; }

    [MaxLength(200)]
    public string? CountryOfOrigin { get; set; }

    // Shipment Details
    [MaxLength(200)]
    public string? PortOfLoading { get; set; }

    [MaxLength(200)]
    public string? PortOfDischarge { get; set; }

    public DateTime? ShipmentDate { get; set; }

    // Documents Required
    public bool CommercialInvoice { get; set; }

    public bool BillOfLading { get; set; }

    public bool CertificateOfOrigin { get; set; }

    public bool InsuranceCertificate { get; set; }

    public bool PackingList { get; set; }

    public bool InspectionCertificate { get; set; }

    public bool QualityCertificate { get; set; }

    [MaxLength(1000)]
    public string? PresentationDeadline { get; set; }

    // Additional Terms
    [MaxLength(1000)]
    public string? PaymentTerms { get; set; }

    [MaxLength(1000)]
    public string? PaymentInstructions { get; set; }

    [MaxLength(1000)]
    public string? InsuranceCoverageDetails { get; set; }

    [MaxLength(1000)]
    public string? AdditionalTerms { get; set; }

    // Status
    [MaxLength(50)]
    public string? Status { get; set; }
}
