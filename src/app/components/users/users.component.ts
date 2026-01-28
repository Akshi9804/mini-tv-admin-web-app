import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { UserService } from '../../services/user/user.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {

  displayedColumns: string[] = ['name', 'email', 'status'];

  activeTab: string = 'users'; // default tab

  regularUsers: any[] = [];
  creators: any[] = [];

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit() {
    this.fetchRegularUsers();
  }

  switchTab(tab: string) {
    this.activeTab = tab;

    if (tab === 'users') {
      this.fetchRegularUsers();
    } else {
      this.fetchCreators();
    }
  }

  fetchRegularUsers() {
    this.userService.getUsersByRole("USER").subscribe((data) => {
      this.regularUsers = data.content;
    });
  }

  fetchCreators() {
    this.userService.getUsersByRole("CREATOR").subscribe((data) => {
      this.creators = data.content;
    });
  }

  onRowClick(user: any) {
    this.router.navigate(['/admin/users', user.id]);
  }
}
