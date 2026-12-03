import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TodoApiService } from 'src/app/cors/services/todo-api.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private todoApiService: TodoApiService
  ) { }

  displayedColumns: string[] = ['SrNo', 'todo', 'status', 'actions'];

  UserTodos: any[] = [];

  dataSource = this.UserTodos;

  userId: any = null;

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const userId = params['id'];

      this.userId = userId ? parseInt(userId, 10) : null;

      this.fetchUserTodos();
    });
  }

  fetchUserTodos() {

    if (this.userId !== null) {

      this.todoApiService.fetchUserTodos(this.userId).subscribe(
        {
          next: (res: any) => {
            if (res && res.todos) {
              this.UserTodos = res.todos;
            } else {
              this.UserTodos = [];
            }
          },
          error: (error) => {
            console.error('Error fetching user todos:', error);
          }
        }
      );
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
        }
      } else {
        console.error(`Failed to delete todo with ID ${data.id}.`);
      }
    });


  }

}
