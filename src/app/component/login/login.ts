import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  isActive: boolean = true;
  test(e:any){
    this.isActive = !this.isActive;
    console.log(e);
  }
}
