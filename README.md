# Student Loan Portal — Clean Architecture vs N-Tier

A side-by-side reference implementation of the same **Student Loan Portal** built twice — once with a traditional **N-Tier (layered)** approach and once following **Clean Architecture** principles (Robert C. Martin). The goal is to make the trade-offs between the two architectural styles concrete and immediately runnable.

---

## Repository Structure

```
├── clean_architecture/
│   ├── api/                   # ASP.NET Core Web API (Clean Architecture)
│   │   ├── StudentLoan.Domain          # Entities + repository interfaces (zero dependencies)
│   │   ├── StudentLoan.Application     # Use-case handlers, DTOs (depends on Domain only)
│   │   ├── StudentLoan.Infrastructure  # MongoDB repos, MongoDbContext (depends on Domain only)
│   │   └── StudentLoan.Api             # Controllers, composition root
│   └── ui/                    # Angular 17 UI (ports & adapters pattern)
│
├── n_tier/
│   ├── api/                   # ASP.NET Core Web API (N-Tier)
│   │   ├── StudentLoan.Models          # Shared domain + DTOs (MongoDB.Bson attributes)
│   │   ├── StudentLoan.DataAccess      # Repositories, MongoDbContext
│   │   ├── StudentLoan.Services        # Business logic
│   │   └── StudentLoan.Api             # Controllers, DI wiring
│   └── ui/                    # Angular 17 UI (services injected directly into components)
│
├── data_store/
│   └── mongodb/               # Local MongoDB config, seed data, and scripts
│
├── cleanarch_vs_ntier.md      # Detailed comparative analysis
└── start_app.md               # Quick-start instructions
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| API | ASP.NET Core (.NET 8), C# |
| UI | Angular 17 |
| Database | MongoDB (local) |
| Scripts | PowerShell |

---

## Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org/) and npm
- [MongoDB Community Edition](https://www.mongodb.com/try/download/community) — or use the bundled scripts in `data_store/mongodb/`

---

## Getting Started

Both implementations share the same MongoDB instance. Start the database first, then choose which solution to run.

### 1. Start MongoDB

```powershell
cd data_store/mongodb/scripts
.\start.ps1
```

### 2. Run the N-Tier Solution (port 5000 / 4200)

```powershell
# Terminal 1 — API
cd n_tier/api/StudentLoan.Api
dotnet run

# Terminal 2 — UI
cd n_tier/ui
npm install
npm start
```

Browse to **http://localhost:4200**

### 3. Run the Clean Architecture Solution (port 5001 / 4201)

```powershell
# Terminal 1 — API
cd clean_architecture/api/StudentLoan.Api
dotnet run

# Terminal 2 — UI
cd clean_architecture/ui
npm install
npm start
```

Browse to **http://localhost:4201**

---

## Key Architectural Differences

### Dependency Direction

```
N-Tier:            Api → Services → DataAccess → Models

Clean Architecture: Api → Application → Domain ← Infrastructure
```

In Clean Architecture, the **Domain sits at the centre**. Both Application and Infrastructure point inward toward Domain. The compiler enforces this — `Domain` has no `ProjectReference` to any other project.

### Testability

| | N-Tier | Clean Architecture |
|---|---|---|
| Unit test business logic | Requires MongoDB test double or live DB | In-memory stub of `IUserRepository` is sufficient |
| Domain model dependencies | MongoDB.Bson attributes on entities | Zero external dependencies |

### Angular UI Pattern

| | N-Tier UI | Clean Architecture UI |
|---|---|---|
| Services | HTTP calls inline in service classes | Use-case classes backed by abstract repository contracts |
| Components | Inject HTTP services directly | Inject use cases only |
| Swappability | HTTP implementation tightly coupled | Swap `HttpUserRepository` with any impl in `app.config.ts` |

---

## Comparative Analysis

See [cleanarch_vs_ntier.md](cleanarch_vs_ntier.md) for a detailed breakdown covering:

- Project / layer structure and compile-time dependency graphs
- Pros and cons of each approach
- When to choose N-Tier vs Clean Architecture
- References to Microsoft architecture guidance and Uncle Bob's original writings

---

## Stopping MongoDB

```powershell
cd data_store/mongodb/scripts
.\stop.ps1
```

---

## References

- [The Clean Architecture — Robert C. Martin (2012)](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Screaming Architecture — Robert C. Martin (2011)](https://blog.cleancoder.com/uncle-bob/2011/09/30/Screaming-Architecture.html)
- [Common Web Application Architectures — Microsoft](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures)
