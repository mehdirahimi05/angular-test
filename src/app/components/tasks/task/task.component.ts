import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Task } from './task.model';
import { CardComponent } from '../../shared/card/card.component';
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks.service';

@Component({
  imports: [CardComponent, DatePipe],
  selector: 'app-task',
  styleUrl: './task.component.css',
  templateUrl: './task.component.html',
})
export class TaskComponent {
  @Input({ required: true }) task!: Task;
  @Output() complete = new EventEmitter<string>();

  // DI in Angular sieht so aus 
  private tasksService = inject(TasksService)

  onCompleteTask(){
  this.tasksService.removeTask(this.task.id);
}
}
