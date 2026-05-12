using LC.DTOs;
using LC.Models;
using LC.Repositories;

namespace LC.Services;

public class LCService : ILCService
{
    private readonly ILCRequestRepository _repository;

    public LCService(ILCRequestRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<LCRequestDto>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();
        return entities.Select(MapToDto);
    }

    public async Task<LCRequestDto?> GetByIdAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);
        return entity is null ? null : MapToDto(entity);
    }

    public async Task<LCRequestDto> CreateAsync(CreateLCRequestDto request)
    {
        var entity = new LCRequest
        {
            Id = Guid.NewGuid(),
            // Applicant Details
            ApplicantName = request.ApplicantName,
            ApplicantAddress = request.ApplicantAddress ?? string.Empty,
            ApplicantContact = request.ApplicantContact ?? string.Empty,
            ApplicantReference = request.ApplicantReference ?? string.Empty,
            // Beneficiary Details
            BeneficiaryName = request.BeneficiaryName,
            BeneficiaryAddress = request.BeneficiaryAddress ?? string.Empty,
            BeneficiaryContact = request.BeneficiaryContact ?? string.Empty,
            // Banking Details
            IssuingBank = request.IssuingBank ?? string.Empty,
            AdvisingBank = request.AdvisingBank ?? string.Empty,
            ConfirmingBank = request.ConfirmingBank ?? string.Empty,
            ReimbursingBank = request.ReimbursingBank ?? string.Empty,
            LCType = request.LCType ?? string.Empty,
            AvailableWith = request.AvailableWith ?? string.Empty,
            ShipmentTerms = request.ShipmentTerms ?? string.Empty,
            PlaceOfExpiry = request.PlaceOfExpiry ?? string.Empty,
            LatestShipmentDate = request.LatestShipmentDate,
            PartialShipmentAllowed = request.PartialShipmentAllowed,
            TransshipmentAllowed = request.TransshipmentAllowed,
            // LC Details
            Amount = request.Amount,
            Currency = request.Currency,
            LCNumber = request.LCNumber ?? string.Empty,
            IssueDate = request.IssueDate,
            ExpiryDate = request.ExpiryDate,
            // Goods Details
            GoodsDescription = request.GoodsDescription ?? string.Empty,
            Quantity = request.Quantity,
            Unit = request.Unit ?? string.Empty,
            UnitPrice = request.UnitPrice,
            CountryOfOrigin = request.CountryOfOrigin ?? string.Empty,
            // Shipment Details
            PortOfLoading = request.PortOfLoading ?? string.Empty,
            PortOfDischarge = request.PortOfDischarge ?? string.Empty,
            ShipmentDate = request.ShipmentDate,
            // Documents Required
            CommercialInvoice = request.CommercialInvoice,
            BillOfLading = request.BillOfLading,
            CertificateOfOrigin = request.CertificateOfOrigin,
            InsuranceCertificate = request.InsuranceCertificate,
            PackingList = request.PackingList,
            InspectionCertificate = request.InspectionCertificate,
            QualityCertificate = request.QualityCertificate,
            PresentationDeadline = request.PresentationDeadline ?? string.Empty,
            // Additional Terms
            PaymentTerms = request.PaymentTerms ?? string.Empty,
            PaymentInstructions = request.PaymentInstructions ?? string.Empty,
            InsuranceCoverageDetails = request.InsuranceCoverageDetails ?? string.Empty,
            AdditionalTerms = request.AdditionalTerms ?? string.Empty,
            // Status and Dates
            Status = string.IsNullOrWhiteSpace(request.Status) ? "Submitted" : request.Status,
            CreatedDate = DateTime.UtcNow
        };

        await _repository.AddAsync(entity);
        return MapToDto(entity);
    }

    public async Task<LCRequestDto?> UpdateStatusAsync(Guid id, string status)
    {
        var entity = await _repository.UpdateStatusAsync(id, status);
        return entity is null ? null : MapToDto(entity);
    }

    private static LCRequestDto MapToDto(LCRequest entity) => new()
    {
        Id = entity.Id,
        // Applicant Details
        ApplicantName = entity.ApplicantName,
        ApplicantAddress = entity.ApplicantAddress,
        ApplicantContact = entity.ApplicantContact,
        ApplicantReference = entity.ApplicantReference,
        // Beneficiary Details
        BeneficiaryName = entity.BeneficiaryName,
        BeneficiaryAddress = entity.BeneficiaryAddress,
        BeneficiaryContact = entity.BeneficiaryContact,
        // Banking Details
        IssuingBank = entity.IssuingBank,
        AdvisingBank = entity.AdvisingBank,
        ConfirmingBank = entity.ConfirmingBank,
        ReimbursingBank = entity.ReimbursingBank,
        LCType = entity.LCType,
        AvailableWith = entity.AvailableWith,
        ShipmentTerms = entity.ShipmentTerms,
        PlaceOfExpiry = entity.PlaceOfExpiry,
        LatestShipmentDate = entity.LatestShipmentDate,
        PartialShipmentAllowed = entity.PartialShipmentAllowed,
        TransshipmentAllowed = entity.TransshipmentAllowed,
        // LC Details
        Amount = entity.Amount,
        Currency = entity.Currency,
        LCNumber = entity.LCNumber,
        IssueDate = entity.IssueDate,
        ExpiryDate = entity.ExpiryDate,
        // Goods Details
        GoodsDescription = entity.GoodsDescription,
        Quantity = entity.Quantity,
        Unit = entity.Unit,
        UnitPrice = entity.UnitPrice,
        CountryOfOrigin = entity.CountryOfOrigin,
        // Shipment Details
        PortOfLoading = entity.PortOfLoading,
        PortOfDischarge = entity.PortOfDischarge,
        ShipmentDate = entity.ShipmentDate,
        // Documents Required
        CommercialInvoice = entity.CommercialInvoice,
        BillOfLading = entity.BillOfLading,
        CertificateOfOrigin = entity.CertificateOfOrigin,
        InsuranceCertificate = entity.InsuranceCertificate,
        PackingList = entity.PackingList,
        InspectionCertificate = entity.InspectionCertificate,
        QualityCertificate = entity.QualityCertificate,
        PresentationDeadline = entity.PresentationDeadline,
        // Additional Terms
        PaymentTerms = entity.PaymentTerms,
        PaymentInstructions = entity.PaymentInstructions,
        InsuranceCoverageDetails = entity.InsuranceCoverageDetails,
        AdditionalTerms = entity.AdditionalTerms,
        // Status and Dates
        Status = entity.Status,
        CreatedDate = entity.CreatedDate
    };
}
