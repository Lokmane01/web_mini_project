import { Component,OnInit,ChangeDetectorRef,ViewChild,ElementRef } from '@angular/core';
import { ChatService } from '../chat.service';
import {NgForm} from '@angular/forms'
import { AuthService } from '../auth.service';
import { IUser } from '../user.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{
  users!:IUser[];
  chats:any = [];
  chat:any = undefined;
  messages:any = undefined;
  user_id:string = "";
  @ViewChild('msgForm') msgForm!: NgForm;
  @ViewChild('msgContainer') msgContainer!: ElementRef;

  s:boolean=false;

  constructor(private router:Router,private chatService:ChatService,private authService:AuthService, private changeDetection: ChangeDetectorRef){}

  ngOnInit(): void {
    this.chatService.getUp().subscribe((res:any)=>{
      this.chatService.getChats().subscribe((res:any)=>{
        if(res.success){
          this.chats = res.data;
          this.chats = this.chats.sort(this.compare)
          this.changeDetection.detectChanges();
        }
      })
    })
    this.chatService.getNewMessage().subscribe((res:any)=>{
      if(res!=""){
        try{
          let data:any = JSON.parse(res);
          if(this.chat!=undefined && this.chat._id==data.chat){
            this.messages.push(data);
          }
          let i = this.chats.findIndex(function(item:any){return item._id.toString()==data.chat});
          if(i>=0){
            this.chats[i].last_message = data.message;
            this.chats[i].last_message_date = data.date;
            this.chats = this.chats.sort(this.compare)
          }
          this.changeDetection.detectChanges();
          this.scrollToBottom();
        }catch(e){}
      }
    });
    this.chatService.getChats().subscribe((res:any)=>{
      if(res.success){
        this.chats = res.data;
        this.chats = this.chats.sort(this.compare)
        this.changeDetection.detectChanges();
      }
    })
    this.user_id = this.authService.getUserId();
  }
  compare(a:any,b:any){
    if(a.last_message_date>b.last_message_date)
      return -1;
    else if(a.last_message_date<b.last_message_date)
      return 1;  
    return 0;
  }
  addChat(user_id:any){
    this.chatService.createChat(user_id).subscribe((res:any)=>{
      if(res.success){
        if(res.isNew){
          this.chats.push(res.data);
          this.chat = res.data;
        }else{
          let j = this.chats.findIndex((item:any)=>{return item.user_id==res.data.user_id});
          this.chat = this.chats[j];
        }
        this.s = false;
        this.setChat(this.chat);
      }
    })
  }
  setChat(chat:any){
    this.chat = chat;
    this.msgForm.reset();
    this.chatService.getMessages(chat._id).subscribe((res:any)=>{
      if(res.success){
        this.messages = res.data;
        this.changeDetection.detectChanges();
        this.scrollToBottom();
      }
    })
  }
  send(){
    let data = {chat:this.chat._id,message:this.msgForm.controls['msg'].value}
    this.chatService.sendMessage(data).subscribe((res:any)=>{
      if(res.success){
        this.msgForm.reset();
        if(this.chat._id==data.chat){
          this.messages.push(res.data);
          let i = this.chats.findIndex(function(item:any){return item._id.toString()==res.data.chat});
          if(i>=0){
            this.chats[i].last_message = res.data.message;
            this.chats[i].last_message_date = res.data.date;
            this.chats = this.chats.sort(this.compare)
          }
          this.changeDetection.detectChanges();
          this.scrollToBottom();
        }
      }
    })
  }
  scrollToBottom(): void {
    try {
        this.msgContainer.nativeElement.scrollTop = this.msgContainer.nativeElement.scrollHeight;
    } catch(err) { }                 
  }
  getDate(date:Date):string{
    if(date==null)
      return "";
    let d0:Date = new Date();
    let d:Date = new Date(date);
    let diff = Math.abs(d.getTime()-d0.getTime());
    if(diff/(1000*60*60*24)<1)
      return d.toISOString().split('T')[1].substring(0,5);
    else if(diff/(1000*60*60*24)<=2)
      return 'yesterday';
    else
    return d.toISOString().split('T')[0].split("-").reverse().join("/");
  }

  search(event:any){
    if(event.target.value!=""){
      this.s = true;
      this.authService.search(event.target.value).subscribe((res:any)=>{
        if(res.success){
          this.users = res.data;
          this.changeDetection.detectChanges();
        }
      })
    }else
      this.s = false;
  }

  logout(){
    this.authService.logout();
    this.router.navigate(['login']);
  }
  getU(){
    return this.authService.getUser();
  }
}
