import { Component } from '@angular/core';
import { Router, RouterLink } from "@angular/router";


import { LoginSignupService } from '../../shared/serevices/login-signup.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-signin-signup',
  standalone: true,
  imports: [CommonModule,RouterLink,ReactiveFormsModule],
  templateUrl: './signin-signup.component.html',
  styleUrl: './signin-signup.component.css'
})
export class SigninSignupComponent {
regForm:boolean=false;
signupForm!:FormGroup;
signinForm!:FormGroup;
href:string="";


constructor(private fb:FormBuilder,private router:Router,private loginService:LoginSignupService){}


}
