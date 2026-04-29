using StudentLoan.Application;
using StudentLoan.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

// ── Composition Root ────────────────────────────────────────────────────────
// Application layer registers use case handlers (no infrastructure knowledge).
// Infrastructure layer registers MongoDB and repository implementations.
// This is the only place all layers are wired together.
builder.Services.AddApplication();
builder.Services.Configure<StudentLoan.Infrastructure.Persistence.Settings.MongoDbSettings>(
    builder.Configuration.GetSection("MongoDb"));
builder.Services.AddInfrastructure();

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
    options.AddPolicy("AngularDev", policy =>
        policy.WithOrigins("http://localhost:4201")
              .AllowAnyHeader()
              .AllowAnyMethod()));

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AngularDev");
app.UseAuthorization();
app.MapControllers();

app.Run();
