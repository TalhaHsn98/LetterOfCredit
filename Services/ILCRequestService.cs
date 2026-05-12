using LC.DTOs;

namespace LC.Services;

public interface ILCService
{
    Task<IEnumerable<LCRequestDto>> GetAllAsync();
    Task<LCRequestDto?> GetByIdAsync(Guid id);
    Task<LCRequestDto> CreateAsync(CreateLCRequestDto request);
    Task<LCRequestDto?> UpdateStatusAsync(Guid id, string status);
}
