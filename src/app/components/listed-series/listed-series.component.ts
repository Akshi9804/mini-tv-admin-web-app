import { Component, OnInit } from '@angular/core';
import {MatGridListModule} from '@angular/material/grid-list';
import { RouterLink } from '@angular/router';
import { Series } from '../../interfaces/series';
import { SeriesService } from '../../services/series/series.service';
import { MatPaginator} from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listed-series',
  standalone: true,
  imports: [MatTableModule,MatGridListModule,RouterLink,CommonModule],
  templateUrl: './listed-series.component.html',
  styleUrl: './listed-series.component.scss'
})
export class ListedSeriesComponent implements OnInit{
  series: Series[]=[];
  dataSource = new MatTableDataSource<Series>([]);

  constructor(private seriesService:SeriesService){}
  ngOnInit(): void {
      this.fetchSeries();
    }

  fetchSeries() {
    this.seriesService.getListedSeries().subscribe({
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
