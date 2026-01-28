import { Component } from '@angular/core';
import { Router } from 'express';
import { UserService } from '../../services/user/user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-manage-admins',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-admins.component.html',
  styleUrl: './manage-admins.component.scss'
})
export class ManageAdminsComponent {
displayedColumns: string[] = ['name', 'email', 'status'];

  admins: any[] = [];

  constructor(
    private userService: UserService
  ) {}

  ngOnInit() {
    this.fetchAdmins();
  }
fetchAdmins() {
    this.userService.getUsersByRole("ADMIN").subscribe((data) => {
      this.admins = data.content;
    });
  }
}
