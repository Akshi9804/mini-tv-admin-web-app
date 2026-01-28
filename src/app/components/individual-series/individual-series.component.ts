import { Component, OnInit } from '@angular/core';
import { Series } from '../../interfaces/series';
import { SeriesService } from '../../services/series/series.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';   // <-- IMPORTANT
import { Creator } from '../../interfaces/creator';
import { UserService } from '../../services/user/user.service';

@Component({
  selector: 'app-individual-series',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './individual-series.component.html',
  styleUrl: './individual-series.component.scss'
})
export class IndividualSeriesComponent implements OnInit {

  series: Series = {
    id: '',
    creatorId: '',
    title: '',
    description: '',
    genres: [],
    language: '',
    thumbnail: '',
    status: '',
    createdAt: 0,
    updatedAt: 0,
    videos: []
  };
  creator: Creator={
    id: '',
    email: '',
    name: '',
    dob: '',
    role: '',
    status: '',
    displayPic: null,
    createdAt: 0,
    updatedAt: 0
  }
  likes: number = 0;
viewsAndEarnings: any = null;


  // dialog state
  showDialog = false;
  dialogAction: 'APPROVE' | 'REJECT' = 'APPROVE';
  dialogMessage: string = '';

  constructor(
    private seriesService: SeriesService,
    private userService:UserService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.getSeriesInfo();
  }

  getSeriesInfo() {
  const seriesId = this.route.snapshot.params['seriesId'];

  if (seriesId) {
    this.seriesService.getSeriesById(seriesId).subscribe((response) => {
      this.series = response;

      // Sort episodes
      this.series.videos.sort((a: any, b: any) => a.sequenceNumber - b.sequenceNumber);

      // Load creator details
      this.loadCreator(this.series.creatorId);

      // Load analytics only when series is LISTED
      if (this.series.status === 'LISTED') {
        this.loadStats(this.series.id);
      }
    });
  }
}

loadCreator(creatorId: string) {
  this.userService.getUserDetails(creatorId).subscribe((res) => {
    this.creator = res;
  });
}

  approveEpisode(episodeId: String) {
    console.log("Approve Episode:", episodeId);
  }

  // ------- DIALOG FUNCTIONS ---------

  openDialog(action: 'APPROVE' | 'REJECT') {
    this.dialogAction = action;
    this.dialogMessage = '';
    this.showDialog = true;
  }

  closeDialog() {
    this.showDialog = false;
  }

  submitDialog() {
    this.seriesService.approveOrRejectSeries(
      this.series.id,
      this.dialogAction,
      this.dialogMessage
    ).subscribe(() => {

      // update UI
      this.series.status = this.dialogAction === 'APPROVE'
        ? 'APPROVED'
        : 'REJECTED';

      this.showDialog = false;
    });
  }
  loadStats(seriesId: string) {

  // Likes
  this.seriesService.getLikesCount(seriesId).subscribe((count) => {
    this.likes = count;
  });

  // Views + Earnings
  this.seriesService.getViewsAndEarnings(seriesId).subscribe((data) => {
    this.viewsAndEarnings = data;
  });
}
goToEpisode(episode: any) {
  this.router.navigate(
    ['/admin/series', this.series.id, episode.id],
    {
      state: {
        series: this.series,
        episode: episode,
        creatorName:this.creator.name
      }
    }
  );
}
}
