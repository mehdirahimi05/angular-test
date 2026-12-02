import { Component, EventEmitter, Input, Output } from '@angular/core';

// type User = {
//     id: string;
//     avatar: string;
//     name: string;
//   };

interface User{
  id: string;
  avatar: string;
  name: string;
}

@Component({
  imports: [],
  selector: 'app-user',
  styleUrl: './user.component.css',
  templateUrl: './user.component.html',
})
export class UserComponent {
  // !: es wird defenitiv initialisiert
  @Input({required: true}) user!: User;
  @Output() select = new EventEmitter<string>(); 

  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }
  onSelectUser(){
    this.select.emit(this.user.id);
  }
}


