import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {

  @Input() editData: any = null;
  @Output() formSubmit = new EventEmitter<any>();
  @Output() formCancel = new EventEmitter<void>();
  today: string = new Date().toISOString().split('T')[0]; 
  taskForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      id: [null],
      todo: ['', Validators.required],       
      dueDate: ['', Validators.required],    
      completed: [false],                    
      userId: [''] ,
      priority: ['medium']     
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editData'] && this.editData) {
      this.taskForm.patchValue({
        id: this.editData.id,
        todo: this.editData.todo,
        dueDate: this.editData.dueDate ? this.formatDate(this.editData.dueDate) : '',
        completed: this.editData.completed,
        userId: this.editData.userId,
        priority: this.editData.priority || 'medium'
      });
    } else if (changes['editData'] && !this.editData) {
      
      this.taskForm.reset({ completed: false });
    }
  }

  
  private formatDate(dateVal: string): string {
    return new Date(dateVal).toISOString().split('T')[0];
  }

  onSubmit() {
    if (this.taskForm.valid) {
      this.formSubmit.emit(this.taskForm.value);
      this.taskForm.reset({ completed: false });
    }
  }

  onCancel() {
    this.formCancel.emit();
  }
}
