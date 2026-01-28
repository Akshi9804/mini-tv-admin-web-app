import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenubarComponent } from '../menubar/menubar.component';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [RouterOutlet,MenubarComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent {
  menuClose = false;

  toggleMenu() {
    this.menuClose = !this.menuClose;
  }
}
