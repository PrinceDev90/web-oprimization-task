import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface projectSummary {
  id: number;
  userId: number;
  completed: boolean;
}

export interface UserTodosResponse {
  todos: any[];
  total: number;
  skip: number;
  limit: number;
}


@Injectable({
  providedIn: 'root'
})
export class TodoApiService {
  
  API_URL = environment.BASE_URL;

  constructor(
    private http: HttpClient,
  ) { }

  getProjects():Observable<projectSummary[]> {
    return this.http.get<projectSummary[]>(`${this.API_URL}/todos?limit=0&select=userId,completed`);
  }

  fetchUserTodos(userId: number, limit: number, skip: number):Observable<UserTodosResponse> {
    return this.http.get<UserTodosResponse>(
      `${this.API_URL}/todos/user/${userId}?limit=${limit}&skip=${skip}`
    );
  }

  deleteTodo(todoId: number):Observable<any> {
    return this.http.delete(`${this.API_URL}/todos/${todoId}`);
  }
  
  addTodo(todoData: any):Observable<any> {
    return this.http.post(`${this.API_URL}/todos/add`, todoData);
  }
  
}
