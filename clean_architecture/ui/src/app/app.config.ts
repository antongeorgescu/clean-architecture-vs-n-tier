import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
import { UserRepository } from './core/domain/repositories/user.repository';
import { LoanRepository } from './core/domain/repositories/loan.repository';
import { PaymentRepository } from './core/domain/repositories/payment.repository';
import { HttpUserRepository } from './infrastructure/http/http-user.repository';
import { HttpLoanRepository } from './infrastructure/http/http-loan.repository';
import { HttpPaymentRepository } from './infrastructure/http/http-payment.repository';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),

    // Composition root: bind abstract domain repositories → concrete HTTP implementations.
    // Swap these to use a mock/in-memory implementation without touching any other layer.
    { provide: UserRepository,    useClass: HttpUserRepository },
    { provide: LoanRepository,    useClass: HttpLoanRepository },
    { provide: PaymentRepository, useClass: HttpPaymentRepository },
  ]
};
