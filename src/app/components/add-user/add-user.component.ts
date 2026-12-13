import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserServiceService } from '../../services/user-service.service';
import { User } from '../../services/user.model';

@Component({
  selector: 'app-add-user',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.css'
})
export class AddUserComponent {

  constructor(private userService : UserServiceService, private router : Router) {}

  name = new FormControl('');
  email = new FormControl('');

  addUser() {
    if(this.name.value && this.email.value) {
      const user : User = {
        name: this.name.value,
        email: this.email.value
      };
    
    this.userService.saveUser(user).subscribe((data) => {
      if(data) {
        this.router.navigate(['/']);
      }
    });
    }
  }

}
