using Microsoft.AspNetCore.Mvc;
using StudentLoan.Application.Common;
using StudentLoan.Application.DTOs;
using StudentLoan.Application.UseCases.GetPaymentsByLoan;

namespace StudentLoan.Api.Controllers;

[ApiController]
[Route("api/loans/{loanId}/[controller]")]
public class PaymentsController : ControllerBase
{
    private readonly IQueryHandler<GetPaymentsByLoanQuery, IEnumerable<PaymentDto>> _handler;

    public PaymentsController(IQueryHandler<GetPaymentsByLoanQuery, IEnumerable<PaymentDto>> handler)
        => _handler = handler;

    [HttpGet]
    public async Task<IActionResult> GetByLoan(string loanId, CancellationToken cancellationToken)
    {
        var result = await _handler.HandleAsync(new GetPaymentsByLoanQuery(loanId), cancellationToken);
        return Ok(result);
    }
}
