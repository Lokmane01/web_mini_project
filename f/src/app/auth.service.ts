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
  save(user:IUser,image:any){
    const formData: FormData = new FormData();
    formData.append('image', image);
    formData.append('user_name', user.user_name);
    return this.http.put('http://localhost:3000/user/',formData,{responseType:'json'});
  }
  setToken(res:any) {
    localStorage.setItem('token', res.token);
  }  
  getToken():string {
    return localStorage.getItem('token')+"";
  }    
  getUserId(){
    let authToken = this.getToken();
    let id = "";
    if(authToken!=""){
      try{
        id = JSON.parse(atob(authToken.split('.')[1])).id;
      }catch(e){}
    }
    return id;
  }    
  getUser(){
    let authToken = this.getToken();
    let user_name = "";
    if(authToken!=""){
      try{
        user_name = JSON.parse(atob(authToken.split('.')[1])).user_name;
      }catch(e){}
    }
    return user_name;
  }      
  logout() {
    localStorage.removeItem("token");
  }
  public isLoggedIn():boolean{
    const authToken = this.getToken();
    return authToken!="null";
  } 

  search(s:string){
    return this.http.get("http://localhost:3000/user/search/"+s,{responseType:'json'});
  }
}
