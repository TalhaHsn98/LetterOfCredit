using LC.Data;
using LC.Models;
using Microsoft.EntityFrameworkCore;

namespace LC.Repositories;

public class LCRequestRepository : ILCRequestRepository
{
    private readonly ApplicationDbContext _context;

    public LCRequestRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<LCRequest>> GetAllAsync() =>
        await _context.LCRequests.AsNoTracking().ToListAsync();

    public async Task<LCRequest?> GetByIdAsync(Guid id) =>
        await _context.LCRequests.AsNoTracking()
            .FirstOrDefaultAsync(x => x.Id == id);

    public async Task<LCRequest> AddAsync(LCRequest request)
    {
        _context.LCRequests.Add(request);
        await _context.SaveChangesAsync();
        return request;
    }

    public async Task<LCRequest?> UpdateStatusAsync(Guid id, string status)
    {
        var entity = await _context.LCRequests.FindAsync(id);
        if (entity is null)
        {
            return null;
        }

        entity.Status = status;
        await _context.SaveChangesAsync();
        return entity;
    }
}
