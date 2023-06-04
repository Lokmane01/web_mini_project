import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { AuthGuard } from './auth.guard';
import { ProfileComponent } from './profile/profile.component';

const routes: Routes = [
  {
    path:"register",
    title:"register",
    component:RegisterComponent,
    canActivate:[AuthGuard],
    data:{login:false}
  },
  {
    path:"login",
    title:"login",
    component:LoginComponent,
    canActivate:[AuthGuard],
    data:{login:false}
  },
  {
    path:"home",
    title:"home",
    component:HomeComponent,
    canActivate:[AuthGuard],
    data:{login:true}
  },
  {
    path:"profile",
    title:"my profile",
    component:ProfileComponent,
    canActivate:[AuthGuard],
    data:{login:true}
  },
  {path:"**",redirectTo:"login"}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
