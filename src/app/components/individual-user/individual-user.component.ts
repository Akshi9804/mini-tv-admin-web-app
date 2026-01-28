import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user/user.service';
import { User } from '../../interfaces/user';
import { SnackbarService } from '../../services/snackbar/snackbar.service';

@Component({
  selector: 'app-individual-user',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './individual-user.component.html',
  styleUrl: './individual-user.component.scss'
})
export class IndividualUserComponent {

  user!: User;
  creatorSeries: any[] = [];
  creatorEarnings: number | null = null;


  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router,
    private snackbar:SnackbarService
  ) {}

  ngOnInit() {
    const userId = this.route.snapshot.params['userId'];
    this.loadUserDetails(userId);
  }

  loadUserDetails(id: string) {
    this.userService.getUserDetails(id).subscribe((data) => {
      this.user = data;

      // Fetch creator-specific info
      if (this.user.role === "CREATOR") {
        this.loadCreatorData(id);
      }
    });
  }

  loadCreatorData(id: string) {
    this.userService.getCreatorSeries(id).subscribe((res) => {
      this.creatorSeries = res.content;
    });

    this.userService.getCreatorEarnings(id).subscribe((res) => {
      this.creatorEarnings = Number(res.earnings);
      console.log(this.creatorEarnings)
    });
  }

  blockUser(userId: string) {
  this.userService.updateUserStatus([userId], "BLOCK")
    .subscribe({
      next: () => {
        this.snackbar.show("User blocked successfully!", "success");
        this.loadUserDetails(this.user.id); // optional reload
      },
      error: () => {
        this.snackbar.show("Failed to block user.", "error");
      }
    });
}

activateUser(userId: string) {
  this.userService.updateUserStatus([userId], "ACTIVATE")
    .subscribe({
      next: () => {
        this.snackbar.show("User activated successfully!", "success");
        this.loadUserDetails(this.user.id);  // optional reload
      },
      error: () => {
        this.snackbar.show("Failed to activate user.", "error");
      }
    });
}

  deleteUser() {
    console.log("DELETE USER");
  }

  goToSeries(seriesId: string) {
  this.router.navigate(['/admin/series', seriesId]);
  }

}
