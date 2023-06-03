import { Component,OnInit,ChangeDetectorRef,ViewChild,ElementRef } from '@angular/core';
import { ChatService } from '../chat.service';
import {NgForm} from '@angular/forms'

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{
  chats:any = [];
  chat:any = undefined;
  @ViewChild('msgForm') msgForm!: NgForm;
  constructor(private chatService:ChatService, private changeDetection: ChangeDetectorRef){}

  ngOnInit(): void {
    this.chatService.getNewMessage().subscribe((res:any)=>{
      console.log(res)
    });
    this.chatService.getChats().subscribe((res:any)=>{
      if(res.success){
        this.chats = res.data;
        this.changeDetection.detectChanges();
      }
    })
  }
  setChat(chat:any){
    this.chat = chat;
    this.msgForm.reset();
  }
  send(){
    let data = {chat:this.chat._id,message:this.msgForm.controls['msg'].value}
    this.chatService.sendMessage(data).subscribe((res:any)=>{
      if(res.success)
        this.msgForm.reset();
      else
        alert("error")
    })
  }
}
