namespace StudentLoan.Application.Common;

/// <summary>
/// Generic query handler abstraction.
/// Controllers depend on this interface — never on repositories directly.
/// </summary>
public interface IQueryHandler<TQuery, TResult>
{
    Task<TResult> HandleAsync(TQuery query, CancellationToken cancellationToken = default);
}
