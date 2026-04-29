using Microsoft.Extensions.DependencyInjection;
using StudentLoan.Domain.Repositories;
using StudentLoan.Infrastructure.Persistence;
using StudentLoan.Infrastructure.Persistence.Repositories;

namespace StudentLoan.Infrastructure;

public static class DependencyInjection
{
    /// <summary>
    /// Registers all infrastructure concerns: MongoDB context and concrete repository implementations.
    /// MongoDbSettings must be configured by the caller (API composition root) before calling this.
    /// </summary>
    public static IServiceCollection AddInfrastructure(this IServiceCollection services)
    {
        services.AddSingleton<MongoDbContext>();

        // Bind Domain interfaces → Infrastructure implementations (Dependency Inversion Principle)
        services.AddScoped<IUserRepository,    UserRepository>();
        services.AddScoped<ILoanRepository,    LoanRepository>();
        services.AddScoped<IPaymentRepository, PaymentRepository>();

        return services;
    }
}
