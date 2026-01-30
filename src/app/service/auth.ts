import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginInfo, LoginResponse, Usuario } from '../models/models';

@Injectable({
  providedIn: 'root',
})

export class Auth {

  private apiUrl = 'http://localhost:8080/api/v1/auth'

  constructor(private http: HttpClient){}

  login(login : LoginInfo) : Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl + '/login', login);
  }

  //reciclo login pq createUserDto es lo mismo  xd
  register(login : LoginInfo) : Observable<void>{
    return this.http.post<void>(this.apiUrl + '/register', login);
  }

}
