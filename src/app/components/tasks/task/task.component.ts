import { Component, Input } from '@angular/core';

interface Task{
  id: string;
  userId: string;
  title: string;
  summary: string;
  dueDate: string;
}

@Component({
  imports: [],
  selector: 'app-task',
  styleUrl: './task.component.css',
  templateUrl: './task.component.html',
})
export class TaskComponent {
  @Input({required: true}) task!: Task;
}
