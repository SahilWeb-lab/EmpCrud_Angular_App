import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserServiceService } from '../../services/user-service.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-user',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.css'
})
export class EditUserComponent {
  constructor(private activatedRoute : ActivatedRoute, private userService : UserServiceService, private router : Router) {}

  name = new FormControl('');
  email = new FormControl('');

  ngOnInit() {
    let userId = this.activatedRoute.snapshot.paramMap.get('id');
    if(userId) {
      this.userService.getUserById(userId).subscribe((data) => {
        this.name.setValue(data.name);
        this.email.setValue(data.email);
      });
    }
  }

  updateUser() {
    let userId = this.activatedRoute.snapshot.paramMap.get('id');
    let name = this.name.value;
    let email = this.email.value;
    if(userId && name && email) {
      let data = {
        name: name,
        email: email
      }
      this.userService.updateUser(data, userId).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }

}
