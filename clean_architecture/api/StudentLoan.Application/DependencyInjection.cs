using Microsoft.Extensions.DependencyInjection;
using StudentLoan.Application.Common;
using StudentLoan.Application.DTOs;
using StudentLoan.Application.UseCases.GetAllUsers;
using StudentLoan.Application.UseCases.GetLoansByUser;
using StudentLoan.Application.UseCases.GetPaymentsByLoan;

namespace StudentLoan.Application;

public static class DependencyInjection
{
    /// <summary>
    /// Registers all use case handlers.
    /// Called from the API composition root — Infrastructure wires the repository implementations separately.
    /// </summary>
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<
            IQueryHandler<GetAllUsersQuery, IEnumerable<UserDto>>,
            GetAllUsersHandler>();

        services.AddScoped<
            IQueryHandler<GetLoansByUserQuery, IEnumerable<LoanDto>>,
            GetLoansByUserHandler>();

        services.AddScoped<
            IQueryHandler<GetPaymentsByLoanQuery, IEnumerable<PaymentDto>>,
            GetPaymentsByLoanHandler>();

        return services;
    }
}
