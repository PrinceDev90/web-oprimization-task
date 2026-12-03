import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TodoApiService {
  
  API_URL = environment.BASE_URL;

  constructor(
    private http: HttpClient,
  ) { }

  getProjects():Observable<any> {
    return this.http.get(`${this.API_URL}/todos?limit=0&select=userId,completed`);
  }

  fetchUserTodos(userId: number):Observable<any> {
    return this.http.get(`${this.API_URL}/todos/user/${userId}?limit=100&skip=0`);
  }

  deleteTodo(todoId: number):Observable<any> {
    return this.http.delete(`${this.API_URL}/todos/${todoId}`);
  }
  
  addTodo(todoData: any):Observable<any> {
    return this.http.post(`${this.API_URL}/todos/add`, todoData);
  }
  
}
