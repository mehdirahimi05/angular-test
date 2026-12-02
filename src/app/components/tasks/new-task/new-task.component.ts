import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewTaskDate } from '../task/task.model';

@Component({
  imports: [FormsModule],
  selector: 'app-new-task',
  styleUrl: './new-task.component.css',
  templateUrl: './new-task.component.html',
})
export class NewTaskComponent {
  @Output() cancel = new EventEmitter<void>();
  @Output() add = new EventEmitter<NewTaskDate>();
  enteredTitle = '';
  enteredummary = '';
  enteredDate = '';

  onCancel(){
    this.cancel.emit();
  }

  onSubmit(){
    this.add.emit({
      title: this.enteredTitle,
      summary: this.enteredummary,
      date: this.enteredDate
    })
  }
}
