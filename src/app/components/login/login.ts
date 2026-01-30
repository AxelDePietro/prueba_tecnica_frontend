import { Component } from '@angular/core';
import { Auth } from '../../service/auth';
import { LoginInfo } from '../../models/models';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Token } from '@angular/compiler';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginData : LoginInfo = {
    username: '',
    password: ''
  }

  constructor(private auth : Auth, private router : Router){}

  login(){

    this.auth.login(this.loginData).subscribe({
      next: (response) => {
        localStorage.setItem("token", response.token);
        console.log('succesful login, token:'+ response.token + 'almacenado');
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error('the password or username is wrong', err)
      }
    });
  }

}
