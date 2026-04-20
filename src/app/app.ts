import { Component, signal } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('myHobbies');
  img = 'images/luffy.jpg';
  oneArcs = ["romace-dawn","egg-head","ennies-lobby"];
}
