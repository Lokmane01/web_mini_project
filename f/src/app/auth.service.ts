import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IUser } from './user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http:HttpClient) {}

  register(user:IUser){
    return this.http.post("http://localhost:3000/register",user,{responseType:'json'});
  }

  login(user:IUser){
    return this.http.post("http://localhost:3000/login",user,{responseType:'json'});
  }
  setToken(res:any) {
    localStorage.setItem('token', res.token);
  }  
  getToken():string|null {
    return localStorage.getItem('token');
  }          
  logout() {
    localStorage.removeItem("token");
  }
  public isLoggedIn():boolean{
    const authToken = this.getToken();
    return authToken!=null && authToken!="";
  } 
}
