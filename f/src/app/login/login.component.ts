import { Component,OnInit,ViewChild  } from '@angular/core';
import { AuthService } from '../auth.service';
import { NgForm } from '@angular/forms';
import { User } from '../user.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  @ViewChild('loginForm') loginForm!: NgForm;
  constructor(private auth:AuthService, private router:Router){}
  ngOnInit(): void {
  }
  login(){
    let user = new User();
    user.user_name = this.loginForm.controls['user_name'].value;
    user.password = this.loginForm.controls['password'].value;
    this.auth.login(user).subscribe((res:any)=>{
      if(res.success){
        this.auth.setToken(res);
        //this.router.navigate(['home']);
      }
      else//to0
        console.log(res)
    })
  }
}
