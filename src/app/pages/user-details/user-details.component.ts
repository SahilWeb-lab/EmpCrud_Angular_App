import { Component, signal } from '@angular/core';
import { UserServiceService } from '../../services/user-service.service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-details',
  imports: [RouterLink],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.css'
})
export class UserDetailsComponent {

  constructor(public userService : UserServiceService, public router : ActivatedRoute) {}

  user : any = signal([]);

  ngOnInit() {
    this.router.params.subscribe((params) => {
      const uid = params['uid'];
      const userData = this.userService.userList();
      const filteredUser = userData.filter((users) => users.id == uid);
      this.user.set(filteredUser[0]);
    })
  }

}
