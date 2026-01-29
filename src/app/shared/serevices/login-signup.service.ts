import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiService } from '../../core/service/api.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginSignupService {

  public login_url = "http://localhost:3000";
  public reg_url = "http://localhost:3000";
  constructor(private http:HttpClient, private api:ApiService) { }

  authLogin(email:string, password:string): Observable<any>
  {
    console.log('Service Data',email,password);
    return this.api.get(this.login_url+'/users?email='+email+'&password='+password);
  }
  userregister(userData:any): Observable<any>
  {
    return this.api.post(this.reg_url + '/users', userData);
  }

  adminLogin(user_name:string, password:string): Observable<any>
  {
    return this.api.get(this.login_url+'/users?email='+user_name+'password='+password+'&role=admin');
  }

  
}
