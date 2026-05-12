using LC.DTOs;
using LC.Services;
using Microsoft.AspNetCore.Mvc;

namespace LC.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LCController : ControllerBase
{
    private readonly ILCService _lcService;

    public LCController(ILCService lcService)
    {
        _lcService = lcService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<LCRequestDto>>> GetAll()
    {
        var results = await _lcService.GetAllAsync();
        return Ok(results);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<LCRequestDto>> GetById(Guid id)
    {
        var result = await _lcService.GetByIdAsync(id);
        return result is null ? NotFound() : Ok(result);
    }

    [HttpPost]
    public async Task<ActionResult<LCRequestDto>> Create([FromBody] CreateLCRequestDto request)
    {
        var created = await _lcService.CreateAsync(request);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPatch("{id:guid}/status")]
    public async Task<ActionResult<LCRequestDto>> UpdateStatus(Guid id, [FromBody] UpdateLCStatusDto request)
    {
        var updated = await _lcService.UpdateStatusAsync(id, request.Status);
        return updated is null ? NotFound() : Ok(updated);
    }
}
