import { PageEvent } from '@angular/material/paginator';
import { ActivatedRoute } from '@angular/router';
import { Subject, of } from 'rxjs';
import { TodoApiService, UserTodosResponse } from 'src/app/cors/services/todo-api.service';
import { TaskListComponent } from './task-list.component';

describe('TaskListComponent pagination', () => {
  let component: TaskListComponent;
  let routeParams: Subject<{ id: string }>;
  let todoApiService: jasmine.SpyObj<TodoApiService>;

  const response: UserTodosResponse = {
    todos: [],
    total: 35,
    skip: 0,
    limit: 10
  };

  beforeEach(() => {
    routeParams = new Subject<{ id: string }>();
    todoApiService = jasmine.createSpyObj<TodoApiService>('TodoApiService', ['fetchUserTodos']);
    todoApiService.fetchUserTodos.and.returnValue(of(response));
    component = new TaskListComponent(
      { params: routeParams } as unknown as ActivatedRoute,
      todoApiService
    );
    component.ngOnInit();
  });

  afterEach(() => component.ngOnDestroy());

  it('requests each page from the server with its limit and skip', () => {
    routeParams.next({ id: '7' });

    expect(todoApiService.fetchUserTodos).toHaveBeenCalledWith(7, 10, 0);

    const pageEvent: PageEvent = {
      pageIndex: 2,
      pageSize: 10,
      length: 35,
      previousPageIndex: 0
    };
    component.onPageChange(pageEvent);

    expect(todoApiService.fetchUserTodos).toHaveBeenCalledWith(7, 10, 20);
  });

  it('fetches a newly selected project from the first page', () => {
    routeParams.next({ id: '7' });
    component.onPageChange({
      pageIndex: 2,
      pageSize: 10,
      length: 35,
      previousPageIndex: 0
    });

    routeParams.next({ id: '12' });

    expect(todoApiService.fetchUserTodos).toHaveBeenCalledWith(12, 10, 0);
    expect(component.pageIndex).toBe(0);
  });
});
