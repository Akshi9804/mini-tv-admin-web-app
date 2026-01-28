import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EpisodeService } from '../../services/episode/episode.service';
import { Series } from '../../interfaces/series';
import { Video } from '../../interfaces/video';
import { SeriesService } from '../../services/series/series.service';
import { SnackbarService } from '../../services/snackbar/snackbar.service';

@Component({
  selector: 'app-individual-episode',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './individual-episode.component.html',
  styleUrl: './individual-episode.component.scss'
})
export class IndividualEpisodeComponent implements OnInit {

  @ViewChild('videoPlayer') videoPlayer!: ElementRef<HTMLVideoElement>;

  series!: Series;
  episode?: Video;
  creatorName!: string;

  likes = 0;
  viewsAndEarnings: any = null;

  showDeleteDialog = false;

  constructor(private router: Router,private route: ActivatedRoute, private episodeService: EpisodeService,private seriesService: SeriesService,private snackbar:SnackbarService) {
    const nav = this.router.getCurrentNavigation();
    this.series = nav?.extras?.state?.['series'];
    this.episode = nav?.extras?.state?.['episode'];
  }

ngOnInit() {
  this.getSeriesAndEpisodeInfo();
}


  loadStats(episodeId: string) {
    this.episodeService.getLikesCount(episodeId).subscribe(count => {
      this.likes = count;
    });

    this.episodeService.getViewsAndEarnings(episodeId).subscribe(data => {
      this.viewsAndEarnings = data;
    });
  }

  getSeriesAndEpisodeInfo(){
    const seriesId = this.route.snapshot.params['seriesId'];
    const episodeId = this.route.snapshot.params['episodeId'];

    if (seriesId) {
      this.seriesService.getSeriesById(seriesId).subscribe((response) => {
        this.series = response;

        this.episode = this.series.videos?.find(
          (ep: Video) => ep.id === episodeId
        );

        if (!this.episode) {
          console.error("Episode not found in series");
          return;
        }

        if (this.series.status === 'LISTED' && this.episode.status === 'APPROVED') {
          this.loadStats(this.episode.id);
        }
      });
    }
  }



  deleteEpisode() {
    // this.episodeService.deleteEpisode(this.episode.id).subscribe(() => {
    //   this.router.navigate(['/admin/series', this.series.id]);
    // });
  }
 approveEpisode(episodeId: string) {
  this.episodeService.updateVideoStatus(episodeId, "APPROVE")
    .subscribe({
      next: () => {
        this.snackbar.show("Episode approved successfully!", "success");

        this.getSeriesAndEpisodeInfo();

      },
      error: () => {
        this.snackbar.show("Failed to approve episode.", "error");
      }
    });
}

rejectEpisode(episodeId: string) {
  this.episodeService.updateVideoStatus(episodeId, "REJECT")
    .subscribe({
      next: () => {
        this.snackbar.show("Episode rejected successfully!", "success");

        // reload route properly
        this.getSeriesAndEpisodeInfo()
      },
      error: () => {
        this.snackbar.show("Failed to reject episode.", "error");
      }
    });
}

}
