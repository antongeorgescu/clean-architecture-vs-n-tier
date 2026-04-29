using Microsoft.AspNetCore.Mvc;
using StudentLoan.Application.Common;
using StudentLoan.Application.DTOs;
using StudentLoan.Application.UseCases.GetLoansByUser;

namespace StudentLoan.Api.Controllers;

[ApiController]
[Route("api/users/{userId}/[controller]")]
public class LoansController : ControllerBase
{
    private readonly IQueryHandler<GetLoansByUserQuery, IEnumerable<LoanDto>> _handler;

    public LoansController(IQueryHandler<GetLoansByUserQuery, IEnumerable<LoanDto>> handler)
        => _handler = handler;

    [HttpGet]
    public async Task<IActionResult> GetByUser(string userId, CancellationToken cancellationToken)
    {
        var result = await _handler.HandleAsync(new GetLoansByUserQuery(userId), cancellationToken);
        return Ok(result);
    }
}
