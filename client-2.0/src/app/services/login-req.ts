import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class LoginReq {
  constructor(private http: HttpClient) {}

  loginAuth(username: string, password: string) {
    const body = {
      userName: username,
      password: password,
    };
    return this.http.post('/api/auth/login', body);
  }
}
