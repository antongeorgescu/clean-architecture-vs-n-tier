using Microsoft.AspNetCore.Mvc;
using StudentLoan.Services.Interfaces;

namespace StudentLoan.Api.Controllers;

[ApiController]
[Route("api/loans/{loanId}/[controller]")]
public class PaymentsController : ControllerBase
{
    private readonly IPaymentService _paymentService;

    public PaymentsController(IPaymentService paymentService)
    {
        _paymentService = paymentService;
    }

    [HttpGet]
    public async Task<IActionResult> GetByLoan(string loanId)
    {
        var payments = await _paymentService.GetPaymentsByLoanAsync(loanId);
        return Ok(payments);
    }
}
