import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { TaskListComponent } from './pages/task-list/task-list.component';
import { ProjectListComponent } from './pages/project-list/project-list.component';

const routes: Routes = [
  {
    path:'',
    redirectTo:'projects-user',
    pathMatch:'full'
  },
  {
    path:'projects-user',
    component:ProjectListComponent
  },
  {
    path: 'user-task-list/:id',
    component: TaskListComponent
  },
  
  {
    path:'**',
    component:NotFoundComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
