import { Component, OnInit } from '@angular/core';
import { Users } from '../../../models/user.model';
import { UserService } from '../../../services/UserService';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  
  users: Users[] = [];
  loading = false;
  comfirm = false;
  
  constructor(private userService:UserService){}

  ngOnInit(): void {
  }

  loadUsers()
  {
    this.loading = true;
    this.userService.getAllUsers().subscribe({
      next: users => {
        this.users = users;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  deleteUser(id:number) {
    if (this.comfirm =true) {
      this.userService.delete(id);
    }
  }
  EditeUser(id:number){}



}
