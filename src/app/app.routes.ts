import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { Component } from '@angular/core';
import { AdminLoginComponent } from './admin/admin-login/admin-login.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { UserCrudComponent } from './admin/user-crud/user-crud.component';
import { ProductComponent } from './product/product.component';
import { SigninSignupComponent } from './customer/signin-signup/signin-signup.component';
import { SellerDashboardComponent } from './customer/seller/seller-dashboard/seller-dashboard.component';
import { BuyerDashboardComponent } from './customer/buyer/buyer-dashboard/buyer-dashboard.component';
import { CheckoutComponent } from './customer/buyer/checkout/checkout.component';
import { PageNotFoundComponent } from './shared/layouts/page-not-found/page-not-found.component';
import { LoginSignupComponent } from './customer/login-signup/login-signup.component';
import { AuthGuardServiceAdmin, AuthGuardServiceSellerBuyer, buyerAuthGuardService, sellerAuthGuardService } from './shared/serevices/auth-guard.service';

 export const routes: Routes = [
    {path:"", redirectTo:"home", pathMatch:"full"},
    
    {path:"home", component:HomeComponent},
    {path:"my-profile", component:UserProfileComponent},
    {path:"contact-us", component:ContactUsComponent},
    {path:'', children:[{path:"admin-login", component:AdminLoginComponent}]},

    {path:'', canActivate: [AuthGuardServiceAdmin], children:[
        {path:"admin-dashboard", component:AdminDashboardComponent},
        {path:"admin/user", component:UserCrudComponent},
        {path:"admin/product", component:ProductComponent}
    ]},
    {path:'',canActivate: [AuthGuardServiceSellerBuyer],children:[
        {path:"login", component:LoginSignupComponent},
        {path:"sign-up", component:LoginSignupComponent}
    ]},
    {path:'',canActivate: [sellerAuthGuardService], children:[
        {path:"seller-dashboard", component:SellerDashboardComponent},
        {path:"seller/product", component:ProductComponent}
    ]},
     {path:'',canActivate: [buyerAuthGuardService], children:[
        {path:"buyer-dashboard", component:BuyerDashboardComponent},
        {path:"checkout", component:CheckoutComponent}
    ]},
    {path:"**", component:PageNotFoundComponent},
];
 

