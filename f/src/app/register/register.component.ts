import { Component,OnInit,ViewChild  } from '@angular/core';
import { AuthService } from '../auth.service';
import { NgForm } from '@angular/forms';
import { User } from '../user.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit{
  @ViewChild('registerForm') registerForm!: NgForm;
  constructor(private auth:AuthService, private router:Router){}
  ngOnInit(): void {
    
  }
  register(){
    let user = new User();
    user.user_name = this.registerForm.controls['user_name'].value;
    user.password = this.registerForm.controls['password'].value;
    this.auth.register(user).subscribe((res:any)=>{
      if(res.success)
        this.router.navigate(['login']);
      else//to0
        console.log(res)
    })
  }
}
