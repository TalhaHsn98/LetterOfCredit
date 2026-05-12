using LC.Models;

namespace LC.Repositories;

public interface ILCRequestRepository
{
    Task<IEnumerable<LCRequest>> GetAllAsync();
    Task<LCRequest?> GetByIdAsync(Guid id);
    Task<LCRequest> AddAsync(LCRequest request);
    Task<LCRequest?> UpdateStatusAsync(Guid id, string status);
}
