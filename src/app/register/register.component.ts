import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { CommonModule, NgIf } from '@angular/common';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, RouterModule, RouterLink, NgIf],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  firstName: string = '';
  lastName: string = '';
  nationality: string = '';
  age: number | null = null;
  gender: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  acceptedTerms: boolean = false;
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  loading: boolean = false;
  errorMessage: string = '';

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  async register(): Promise<void> {
    this.errorMessage = '';
    if (
      !this.firstName ||
      !this.lastName ||
      !this.email ||
      !this.nationality ||
      !this.age ||
      !this.gender ||
      !this.password ||
      !this.confirmPassword
    ) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }
    if (this.age < 18 || this.age > 100) {
      this.errorMessage = 'Please enter a valid age.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }
    if (!this.acceptedTerms) {
      this.errorMessage = 'Please accept the Terms & Conditions.';
      return;
    }
    try {
      this.loading = true;
      await this.authService.register(this.email, this.password, {
        firstName: this.firstName,
        lastName: this.lastName,
        nationality: this.nationality,
        age: this.age,
        gender: this.gender,
      });
      alert('Account created successfully!');
      await this.router.navigate(['/login']);
    } catch (error: any) {
      console.error('Registration error:', error);
      switch (error.code) {
        case 'auth/email-already-in-use':
          this.errorMessage = 'This email address is already registered.';
          break;
        case 'auth/invalid-email':
          this.errorMessage = 'Please enter a valid email address.';
          break;
        case 'auth/weak-password':
          this.errorMessage =
            'Password is too weak. Please use a stronger password.';
          break;
        case 'auth/network-request-failed':
          this.errorMessage =
            'Network error. Please check your internet connection.';
          break;
        default:
          this.errorMessage = 'Registration failed. Please try again.';
      }
    } finally {
      this.loading = false;
    }
  }
}
