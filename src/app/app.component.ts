import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { UserComponent } from './components/user/user.component';
import { DUMMY_USERS } from './dummy-users';
import { TasksComponent } from './components/tasks/tasks.component';

@Component({
  imports: [RouterOutlet, HeaderComponent, UserComponent, TasksComponent],
  selector: 'app-root',
  styleUrl: './app.component.css',
  templateUrl: './app.component.html',
})
export class AppComponent {
  users = DUMMY_USERS;
  selectedtUserId?: string;
  
  get selectedUser(){
    return this.users.find((user) => user.id === this.selectedtUserId);
  }

  onSelectUser(id: string) {
    this.selectedtUserId = id;
  }
}
