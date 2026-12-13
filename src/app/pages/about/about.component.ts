import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  constructor(public router : ActivatedRoute) {}

  name = signal("");
  age = signal(0);

  ngOnInit() {
    this.router.params.subscribe((params) => {
      this.name.set(params['name']);
      this.age.set(params['age']);
      // console.log(params);
    })
  }
}
