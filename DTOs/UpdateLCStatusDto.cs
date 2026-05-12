using System.ComponentModel.DataAnnotations;

namespace LC.DTOs;

public class UpdateLCStatusDto
{
    [Required]
    [MaxLength(50)]
    public string Status { get; set; } = string.Empty;
}
