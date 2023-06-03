import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  {
    path:"register",
    component:RegisterComponent,
    canActivate:[AuthGuard],
    data:{login:false}
  },
  {
    path:"login",
    component:LoginComponent,
    canActivate:[AuthGuard],
    data:{login:false}
  },
  {
    path:"home",
    component:HomeComponent,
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
