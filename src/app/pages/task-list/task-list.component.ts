import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TodoApiService } from 'src/app/cors/services/todo-api.service';
import { PageEvent } from '@angular/material/paginator';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit, OnDestroy {

  constructor(
    private route: ActivatedRoute,
    private todoApiService: TodoApiService
  ) { }

  displayedColumns: string[] = ['SrNo', 'todo', 'status', 'actions'];

  UserTodos: any[] = [];

  dataSource = this.UserTodos;

  userId: number | null = null;
  readonly defaultPageSize = 10;
  pageIndex = 0;
  pageSize = this.defaultPageSize;
  totalTodos = 0;
  isFetchingTodos = false;
  fetchError: string | null = null;

  private routeSubscription?: Subscription;
  private todosRequest?: Subscription;

  ngOnInit(): void {
    this.routeSubscription = this.route.params.subscribe(params => {
      const userId = params['id'];

      this.userId = userId ? parseInt(userId, 10) : null;
      this.pageIndex = 0;
      this.UserTodos = [];
      this.totalTodos = 0;
      this.todosRequest?.unsubscribe();
      this.fetchUserTodos();
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
    this.todosRequest?.unsubscribe();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.fetchUserTodos();
  }

  fetchUserTodos() {
    this.todosRequest?.unsubscribe();

    if (this.userId !== null) {
      this.isFetchingTodos = true;
      this.fetchError = null;
      const skip = this.pageIndex * this.pageSize;

      this.todosRequest = this.todoApiService.fetchUserTodos(this.userId, this.pageSize, skip).subscribe({
        next: (res) => {
          this.UserTodos = res.todos ?? [];
          this.dataSource = this.UserTodos;
          this.totalTodos = res.total ?? 0;
          this.isFetchingTodos = false;
        },
        error: (error) => {
          this.isFetchingTodos = false;
          this.fetchError = 'Could not load tasks. Please try again.';
          console.error('Error fetching user todos:', error);
        }
      });
    } else {
      this.isFetchingTodos = false;
    }
  }



  // common add/update
  selectedTodo: any = null;
  showForm: boolean = false;


  onEditClick(todo: any) {
    this.selectedTodo = { ...todo };
    this.showForm = true;
  }


  onAddClick() {
    // this.selectedTodo = null;
    this.selectedTodo = { userId: this.userId, todo: '', dueDate: '', completed: false };
    this.showForm = true;
  }


  handleSaveTask(formData: any) {
    if (formData.id) {

      const index = this.UserTodos.findIndex((t: any) => t.id === formData.id);
      if (index !== -1) {
        this.UserTodos[index] = { ...this.UserTodos[index], ...formData };
      }
    } else {
      this.UserTodos.unshift({ ...formData, id: Date.now() });
    }
    this.UserTodos = [...this.UserTodos];

    this.showForm = false;
    this.selectedTodo = null;
  }

  onDeleteClick(data: any) {
    this.todoApiService.deleteTodo(data.id).subscribe((res: any) => {
      if (res && res.isDeleted) {
        const index = this.UserTodos.findIndex((t: any) => t.id === data.id);
        if (index !== -1) {
          this.UserTodos.splice(index, 1);
          this.UserTodos = [...this.UserTodos];
          this.dataSource = this.UserTodos;
          this.totalTodos -= 1;
          if (this.UserTodos.length === 0 && this.pageIndex > 0) {
            this.pageIndex -= 1;
            this.fetchUserTodos();
          }
        }
      } else {
        console.error(`Failed to delete todo with ID ${data.id}.`);
      }
    });


  }

}
