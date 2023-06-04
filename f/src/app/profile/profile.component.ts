import { AfterViewChecked, Component,ElementRef,OnInit,ViewChild  } from '@angular/core';
import { AuthService } from '../auth.service';
import { NgForm } from '@angular/forms';
import { User } from '../user.model';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent{

  @ViewChild('pForm') pForm!: NgForm;
  @ViewChild("image") image!:ElementRef
  constructor(private auth:AuthService){}
 
  save(){
    let user = new User();
    user.user_name = this.pForm.controls['user_name'].value;
    this.auth.save(user,this.image.nativeElement.files[0]).subscribe((res:any)=>{
      if(res.success){
      }
      else//to0
        console.log(res)
    })
  }
}
