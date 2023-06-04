import { Injectable } from '@angular/core';
import { io } from "socket.io-client";
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';


@Injectable({
  providedIn: 'root'
})
export class ChatService {

  constructor(private http:HttpClient,private authService:AuthService) { }
  socket = io('http://localhost:3001',{
    extraHeaders: {
      "auth": this.authService.getToken()
    }
  });
  public message$: BehaviorSubject<string> = new BehaviorSubject('');
  public getNewMessage = () => {
    this.socket.on('message', (message) =>{
      this.message$.next(message);
    });
    return this.message$.asObservable();
  };

  
  public up$: BehaviorSubject<string> = new BehaviorSubject('');
  public getUp = () => {
    this.socket.on('up', (message) =>{
      this.up$.next(message);
    });
    return this.up$.asObservable();
  };

  public createChat(user:string){
    return this.http.post('http://localhost:3000/chat',{user:user},{responseType:'json'});
  }
  public getChats(){
    return this.http.get('http://localhost:3000/chat',{responseType:'json'});
  }
  //Message
  public sendMessage(data:Object){
    return this.http.post('http://localhost:3000/message',data,{responseType:'json'});
  }
  public getMessages(chat:string){
    return this.http.get('http://localhost:3000/message/'+chat,{responseType:'json'});
  }
}
