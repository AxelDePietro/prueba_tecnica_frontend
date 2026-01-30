import { Component } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { Login } from '../../components/login/login';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(private router : Router){}


  logout(){
    localStorage.removeItem("token");
    this.router.navigate(['/']);
  }

}
