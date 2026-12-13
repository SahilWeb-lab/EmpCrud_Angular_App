import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from './user.model';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

  constructor(private http: HttpClient) { }
  url = "http://localhost:3000/users";
  
  getUsers() {
    return this.http.get<User[]>(this.url);
  }

  saveUser(data : User) {
    return this.http.post(this.url, data);
  }

  deleteUser(id: number | undefined | string) {
    return this.http.delete(`${this.url}/${id}`);
  }

  getUserById(id: number | undefined | string) {
    return this.http.get<User>(`${this.url}/${id}`);
  }

  updateUser(data : User, id : string | number) {
    return this.http.put(`${this.url}/${id}`, data);
  }

}
