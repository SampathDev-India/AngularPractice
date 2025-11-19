import { Component, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-users.componet',
  standalone: true,
  imports: [],
  templateUrl: './users.componet.html',
  styleUrl: './users.componet.css'
})
export class UsersComponet  implements OnInit{

  users: User[] = [];   // FIXED

  constructor(private userService:UserService){}

  ngOnInit():void{
    this.userService.getAll().subscribe(res => this.users = res);
  }
}
