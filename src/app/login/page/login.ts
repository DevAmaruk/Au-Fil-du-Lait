import { Component, inject, signal } from '@angular/core';
import { form, required, FormField } from '@angular/forms/signals';
import { Auth } from '../../core/auth/auth';
import { Router } from '@angular/router';

@Component({
  imports: [FormField],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);

  private signUpModel = signal({
    email: '',
    password: '',
  });

  protected signUpForm = form(this.signUpModel, (fields) => {
    required(fields.email, {
      message: "L'adresse courriel est requise",
    });
    required(fields.password, {
      message: 'Le mot de passe est requis',
    });
  });

  protected async onSubmit(event: Event) {
    event.preventDefault();

    const userCred = await this.auth.signUpUser(
      this.signUpModel().email,
      this.signUpModel().password,
    );
    await this.router.navigate(['/today']);
  }
}
