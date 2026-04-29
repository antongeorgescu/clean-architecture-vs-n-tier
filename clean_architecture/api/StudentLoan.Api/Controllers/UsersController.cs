using Microsoft.AspNetCore.Mvc;
using StudentLoan.Application.Common;
using StudentLoan.Application.DTOs;
using StudentLoan.Application.UseCases.GetAllUsers;

namespace StudentLoan.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    // Controller depends on IQueryHandler — never on repositories or infrastructure types.
    private readonly IQueryHandler<GetAllUsersQuery, IEnumerable<UserDto>> _handler;

    public UsersController(IQueryHandler<GetAllUsersQuery, IEnumerable<UserDto>> handler)
        => _handler = handler;

    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        var result = await _handler.HandleAsync(new GetAllUsersQuery(), cancellationToken);
        return Ok(result);
    }
}
