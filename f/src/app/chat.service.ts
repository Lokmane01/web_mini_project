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
/*
  public sendMessage(message: any) {
    console.log('sendMessage: ', message)
    this.socket.emit('message', message);
  }
*/
  public getNewMessage = () => {
    this.socket.on('message', (message) =>{
    console.log("m:"+message)
      this.message$.next(message);
    });
    return this.message$.asObservable();
  };

  public createChat(users:string[]){
    return this.http.post('http://localhost:3000/chat',users,{responseType:'json'});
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
