import { Component,OnInit,ChangeDetectorRef } from '@angular/core';
import { ChatService } from '../chat.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{
  chats:any = [];
  c_chat:any = undefined;
  constructor(private chat:ChatService, private changeDetection: ChangeDetectorRef){}

  ngOnInit(): void {
    this.chat.getNewMessage().subscribe((res:any)=>{

    });
    this.chat.getChats().subscribe((res:any)=>{
      if(res.success){
        this.chats = res.data;
        this.changeDetection.detectChanges();
      }
    })
  }
  setChat(chat:any){
    this.c_chat = chat;
  }
}
