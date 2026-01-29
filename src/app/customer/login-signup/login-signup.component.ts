import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ɵInternalFormsSharedModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { User } from '../../core/models/object-model';
import { LoginSignupService } from '../../shared/serevices/login-signup.service';

@Component({
  selector: 'app-login-signup',
  standalone: true,
  imports: [CommonModule, ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './login-signup.component.html',
  styleUrl: './login-signup.component.css',
})
export class LoginSignupComponent {
  regForm: boolean = true;
  signupForm!: FormGroup;
  signinForm!: FormGroup;
  signupsSubmitted = false;
  href: string = '';
  user_data: any;
  user_dto!: User;
  user_reg_data: any;
  signInformvalue: any = {};
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private api: LoginSignupService,
  ) { }

  ngOnInit() {
    this.href = this.router.url;
    if (this.href == '/login') {
      this.regForm = false;
    } else if (this.href == '/signup') {
      this.regForm = true;
    }

    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      age: ['', Validators.required],
      gender: [''],
      email: ['', [Validators.required, Validators.email]],
      mobNumber: ['', Validators.required], // Changed from mobile_no to match HTML
      password: ['', Validators.required],
      // Nested group to match [formGroupName]="address"
      address: this.fb.group({
        addLine1: ['', Validators.required],
        addLine2: [''],
        city: ['', Validators.required],
        state: ['', Validators.required],
        zipCode: ['', Validators.required],
      }),
      language: [[]],
      aboutYou: [''],
      uploadPhoto: [''],
      agreetc: [false, Validators.requiredTrue],
      role: ['buyer', Validators.required], // Matches your "What Do You Want For?" select
    });

    this.signinForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });


  }

  onsubmitSignup() {
    this.signupsSubmitted = true;
    if (this.signupForm.invalid) {
      return;
    }

    // Since your form structure matches your User class structure perfectly:
    this.user_dto = this.signupForm.value;

    this.api.userregister(this.user_dto).subscribe({
      next: (res) => {
        alert('Registration Successful');
        this.signupForm.reset();
        this.signupsSubmitted = false;
        this.router.navigate(['/login']); // Correct path
      },
      error: (err) => {
        console.error("Signup failed", err);
        alert("Registration failed. Please try again.");
      }
    });
  }

  onsubmitSignin() {
  if (this.signinForm.invalid) return;

  const { email, password } = this.signinForm.value;
console.log(this.signinForm.value);
  this.api.authLogin(email, password).subscribe({
    next: (data) => {
      if (data && data.length > 0) {
        const user = data[0];

        // Set session items once (Dry Principle)
        sessionStorage.setItem('user_session_id', user.id);
        sessionStorage.setItem('user_name', user.name);
        sessionStorage.setItem('role', user.role);

        // Navigate based on role
        if (user.role === 'seller') {
          this.router.navigate(['/seller-dashboard']);
        } else if (user.role === 'buyer') {
          this.router.navigate(['/buyer-dashboard']);
        } else {
          alert("Role not recognized.");
        }
      } else {
        alert("Invalid email or password.");
      }
    },
    error: (err) => {
      console.error(err);
      alert("Server error. Please try again later.");
    }
  });
}
}