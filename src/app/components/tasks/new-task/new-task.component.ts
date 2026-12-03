import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewTaskData } from '../task/task.model';
import { TasksService } from '../tasks.service';

@Component({
  imports: [FormsModule],
  selector: 'app-new-task',
  styleUrl: './new-task.component.css',
  templateUrl: './new-task.component.html',
})
export class NewTaskComponent {
  @Input({required: true}) userId!: string;
  @Output() close = new EventEmitter<void>();
  enteredTitle = '';
  enteredummary = '';
  enteredDate = '';

  private tasksServie = inject(TasksService);

  onCancel(){
    this.close.emit();
  }

  onSubmit(){
    this.tasksServie.addTask({
      title: this.enteredTitle,
      summary: this.enteredummary,
      date: this.enteredDate,
    }, 
    this.userId
  );
  this.close.emit();
  }
}
