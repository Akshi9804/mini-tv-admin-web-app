import { Component } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Series } from '../../interfaces/series';
import { SeriesService } from '../../services/series/series.service';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-series-under-review',
  standalone: true,
  imports: [MatTableModule,MatGridListModule,RouterLink,CommonModule],
  templateUrl: './series-under-review.component.html',
  styleUrl: './series-under-review.component.scss'
})
export class SeriesUnderReviewComponent {
  series: Series[]=[];
  dataSource = new MatTableDataSource<Series>([]);
  
    constructor(private seriesService:SeriesService){}
    ngOnInit(): void {
        this.fetchSeries();
      }
  
    fetchSeries() {
      this.seriesService.getSeriesUnserReview().subscribe({
        next: (res) => {
          this.series = res.content;
          this.dataSource.data = this.series;
        },
        error: (error) => {
          console.log('Error fetching data');
        },
      });
    }
}
