import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TodoApiService } from 'src/app/cors/services/todo-api.service';

@Component({
  selector: 'app-project-list',
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.css']
})
export class ProjectListComponent {

  constructor(private todoApiService: TodoApiService, private router: Router) { }

  isProjectListFetching: boolean = false;

  ngOnInit(): void {
    this.getAllProjects();
  }

  projectList: { userId: number, total: number, completed: number, percentage: number }[] = [];

  getAllProjects() {
    this.isProjectListFetching = true;
    this.todoApiService.getProjects().subscribe(
      {
        next: (response: any) => {
          if (response && response.todos) {

            this.isProjectListFetching = false;
            const groupedProjects = new Map<number, { userId: number, total: number, completed: number, percentage: number }>();
            
            response.todos.forEach((todo: any) => {

              if (!groupedProjects.has(todo.userId)) {

                groupedProjects.set(todo.userId, {
                  userId: todo.userId,
                  total: 0,
                  completed: 0,
                  percentage: 0
                });
              }

              const userSummary = groupedProjects.get(todo.userId)!;

              userSummary.total += 1;

              if (todo.completed) {
                userSummary.completed += 1;
              }

              userSummary.percentage = Math.round((userSummary.completed / userSummary.total) * 100);
            });

            this.projectList = Array.from(groupedProjects.values());
          }
        },
        error: (error) => {
          this.isProjectListFetching = false;
          console.error('Error fetching projects:', error);
        }
      }
    );
  }




  navigateToProject(userId: number) {
    this.router.navigate(['/user-task-list', userId]);
  }

}
