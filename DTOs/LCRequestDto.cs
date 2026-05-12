namespace LC.DTOs;

public class LCRequestDto
{
    public Guid Id { get; set; }

    // Applicant Details
    public string ApplicantName { get; set; } = string.Empty;
    public string ApplicantAddress { get; set; } = string.Empty;
    public string ApplicantContact { get; set; } = string.Empty;
    public string ApplicantReference { get; set; } = string.Empty;

    // Beneficiary Details
    public string BeneficiaryName { get; set; } = string.Empty;
    public string BeneficiaryAddress { get; set; } = string.Empty;
    public string BeneficiaryContact { get; set; } = string.Empty;

    // Banking Details
    public string IssuingBank { get; set; } = string.Empty;
    public string AdvisingBank { get; set; } = string.Empty;
    public string ConfirmingBank { get; set; } = string.Empty;
    public string ReimbursingBank { get; set; } = string.Empty;
    public string LCType { get; set; } = string.Empty;
    public string AvailableWith { get; set; } = string.Empty;
    public string ShipmentTerms { get; set; } = string.Empty;
    public string PlaceOfExpiry { get; set; } = string.Empty;
    public DateTime? LatestShipmentDate { get; set; }
    public bool PartialShipmentAllowed { get; set; }
    public bool TransshipmentAllowed { get; set; }

    // LC Details
    public decimal Amount { get; set; }
    public string Currency { get; set; } = string.Empty;
    public string LCNumber { get; set; } = string.Empty;
    public DateTime? IssueDate { get; set; }
    public DateTime? ExpiryDate { get; set; }

    // Goods Details
    public string GoodsDescription { get; set; } = string.Empty;
    public decimal? Quantity { get; set; }
    public string Unit { get; set; } = string.Empty;
    public decimal? UnitPrice { get; set; }
    public string CountryOfOrigin { get; set; } = string.Empty;

    // Shipment Details
    public string PortOfLoading { get; set; } = string.Empty;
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
    public string PresentationDeadline { get; set; } = string.Empty;

    // Additional Terms
    public string PaymentTerms { get; set; } = string.Empty;
    public string PaymentInstructions { get; set; } = string.Empty;
    public string InsuranceCoverageDetails { get; set; } = string.Empty;
    public string AdditionalTerms { get; set; } = string.Empty;

    // Status and Dates
    public string Status { get; set; } = string.Empty;
    public DateTime CreatedDate { get; set; }
}
