import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Lock, LucideAngularModule, Mail, User } from 'lucide-angular';
import { PasswordMatchDirective } from '../_validators/password-match';
import { AuthService } from '../_services/auth-service';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, FormsModule, RouterLink, LucideAngularModule, PasswordMatchDirective],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup implements OnInit {
  @ViewChild('signupForm') signupForm!: NgForm;

  signupModel = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  protected readonly User = User;
  protected readonly Mail = Mail;
  protected readonly Lock = Lock;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    if (localStorage.getItem('token')) this.router.navigate(['/home']);
  }

  onSubmit(): void {
    if (this.signupForm.invalid) {
      this.signupForm.form.markAllAsTouched();
      return;
    }

    if (this.signupForm.value.password !== this.signupForm.value.confirmPassword)
      return alert('Passwords do not match');

    this.authService
      .register({
        name: this.signupForm.value.name,
        email: this.signupForm.value.email,
        password: this.signupForm.value.password,
      })
      .subscribe({
        next: (response) => {
          localStorage.setItem('token', JSON.stringify(response.data.token));
          this.router.navigate(['/home']);
        },
        error: (error) => alert(error.error.message),
      });
  }
}
