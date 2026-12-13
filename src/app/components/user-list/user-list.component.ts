import { Component, signal } from '@angular/core';
import { UserServiceService } from '../../services/user-service.service';
import { User } from '../../services/user.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {
  constructor(private userService: UserServiceService, private router: Router) {}

  userData = signal<User[] | undefined>(undefined);

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe((data) => {
      this.userData.set(data);
    });
  }

  deleteUser(id: number | undefined | string) {
    this.userService.deleteUser(id).subscribe((resp) => {
      if(resp) {
        this.loadUsers();
      }
    })
  }

  editUser(id: number | undefined | string) { 
    this.router.navigate(['/edit-user', id]);
  }
}
