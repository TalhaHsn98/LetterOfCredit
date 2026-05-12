using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace LC.Models;

public class LCRequest
{
    [Key]
    public Guid Id { get; set; }

    // Applicant Details
    [Required]
    [MaxLength(200)]
    public string ApplicantName { get; set; } = string.Empty;

    [MaxLength(500)]
    public string ApplicantAddress { get; set; } = string.Empty;

    [MaxLength(100)]
    public string ApplicantContact { get; set; } = string.Empty;

    [MaxLength(200)]
    public string ApplicantReference { get; set; } = string.Empty;

    // Beneficiary Details
    [Required]
    [MaxLength(200)]
    public string BeneficiaryName { get; set; } = string.Empty;

    [MaxLength(500)]
    public string BeneficiaryAddress { get; set; } = string.Empty;

    [MaxLength(100)]
    public string BeneficiaryContact { get; set; } = string.Empty;

    // Banking Details
    [MaxLength(200)]
    public string IssuingBank { get; set; } = string.Empty;

    [MaxLength(200)]
    public string AdvisingBank { get; set; } = string.Empty;

    [MaxLength(200)]
    public string ConfirmingBank { get; set; } = string.Empty;

    [MaxLength(200)]
    public string ReimbursingBank { get; set; } = string.Empty;

    [MaxLength(100)]
    public string LCType { get; set; } = string.Empty;

    [MaxLength(100)]
    public string AvailableWith { get; set; } = string.Empty;

    [MaxLength(100)]
    public string ShipmentTerms { get; set; } = string.Empty;

    [MaxLength(200)]
    public string PlaceOfExpiry { get; set; } = string.Empty;

    public DateTime? LatestShipmentDate { get; set; }

    public bool PartialShipmentAllowed { get; set; }

    public bool TransshipmentAllowed { get; set; }

    // LC Details
    [Required]
    [Precision(18, 2)]
    public decimal Amount { get; set; }

    [Required]
    [MaxLength(3)]
    public string Currency { get; set; } = string.Empty;

    [MaxLength(50)]
    public string LCNumber { get; set; } = string.Empty;

    public DateTime? IssueDate { get; set; }

    public DateTime? ExpiryDate { get; set; }

    // Goods Details
    [MaxLength(1000)]
    public string GoodsDescription { get; set; } = string.Empty;

    [Precision(18, 2)]
    public decimal? Quantity { get; set; }

    [MaxLength(50)]
    public string Unit { get; set; } = string.Empty;

    [Precision(18, 2)]
    public decimal? UnitPrice { get; set; }

    [MaxLength(200)]
    public string CountryOfOrigin { get; set; } = string.Empty;

    // Shipment Details
    [MaxLength(200)]
    public string PortOfLoading { get; set; } = string.Empty;

    [MaxLength(200)]
    public string PortOfDischarge { get; set; } = string.Empty;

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
    public string PresentationDeadline { get; set; } = string.Empty;

    // Additional Terms
    [MaxLength(1000)]
    public string PaymentTerms { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string PaymentInstructions { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string AdditionalTerms { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string InsuranceCoverageDetails { get; set; } = string.Empty;

    // Status and Dates
    [Required]
    [MaxLength(50)]
    public string Status { get; set; } = string.Empty;

    [Required]
    public DateTime CreatedDate { get; set; }
}
