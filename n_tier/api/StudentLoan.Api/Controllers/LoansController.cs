using Microsoft.AspNetCore.Mvc;
using StudentLoan.Services.Interfaces;

namespace StudentLoan.Api.Controllers;

[ApiController]
[Route("api/users/{userId}/[controller]")]
public class LoansController : ControllerBase
{
    private readonly ILoanService _loanService;

    public LoansController(ILoanService loanService)
    {
        _loanService = loanService;
    }

    [HttpGet]
    public async Task<IActionResult> GetByUser(string userId)
    {
        var loans = await _loanService.GetLoansByUserAsync(userId);
        return Ok(loans);
    }
}
