import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  title = 'chat';
  s:boolean=true;
  
  constructor(private router:Router,private authService:AuthService){
    router.events.subscribe((val) => {
      // see also 
      if(val instanceof NavigationEnd){

        this.s = val.url=='/home' ||  val.url=='/profile'
      }
  });
  }
  ngOnInit(): void {
  }
  logout(){
    this.authService.logout();
    this.router.navigate(['login']);
  }
}
