import { Injectable } from '@angular/core';
import { consts } from '../consts';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly BackendUrl = consts.BACKEND_URL;

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    const body = { email, password };
    return this.http.post<any>(`${this.BackendUrl}/users/login`, body);
  }

  register(user: { name: string; email: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.BackendUrl}/users/signup`, user);
  }
}
