import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GetSeriesResponse } from '../../interfaces/get-series-response';
import { Series } from '../../interfaces/series';

@Injectable({
  providedIn: 'root'
})
export class SeriesService {
  private baseUrl = 'http://localhost:8080/series';
  private adminTokenWithoutBearer="eyJhbGciOiJIUzM4NCJ9.eyJyb2xlIjoiQURNSU4iLCJ1c2VySWQiOiI1YWM3NjlkNi05MTA4LTRlZGEtOTc0MC00NmNkZDVhZGVmMDMiLCJzdWIiOiJha3NoaXRoYXJlZGR5YWtraTA5QGdtYWlsLmNvbSIsImlhdCI6MTc2NjE5NTM1MSwiZXhwIjoxNzY2MjgxNzUxfQ.r3tOyUZZ1M3Uw8aapWmWkf6YClvdMnCINr1HIdpmWkgNLoSLK11rIdOkOWxbRYeZ"
  private adminToken = `Bearer ${this.adminTokenWithoutBearer}`;

  constructor(private http: HttpClient) {}

   private getHeaders() {
    return new HttpHeaders({
      Authorization: this.adminToken
    });
  }

  getListedSeries(): Observable<GetSeriesResponse> {
    return this.http.get<GetSeriesResponse>(`${this.baseUrl}?size=1000`);
  }

  getSeriesUnserReview(): Observable<any> {
    return this.http.get<any>(
      `http://localhost:8080/admin/series?status=UNDER_REVIEW&page=0&size=1000`,
      { headers: this.getHeaders() }
    );
  }

  getSeriesById(id: string): Observable<Series> {
    return this.http.get<any>(
      `http://localhost:8080/admin/series/${id}`,{
    headers: this.getHeaders()
  }
    );
  }

  approveOrRejectSeries(seriesId: string,action:String,message:String): Observable<any> {
    const url = `http://localhost:8080/admin/series/${seriesId}/review`;

    const body = {
      action: action,
      message: message
    };

    return this.http.put<any>(url, body, {
      headers: this.getHeaders()
    });
  }

  

   getViewsAndEarnings(seriesId: string) {
  return this.http.get<any>(
    `http://localhost:8080/earnings`,
    {
      headers: this.getHeaders(),
      params: {
        entityId: seriesId,
        entityType: 'SERIES'
      }
    }
  );
}

  getLikesCount(seriesId: string) {
  return this.http.get<number>(
    `http://localhost:8080/likes/count`,
    {
      headers: this.getHeaders(),
      params: {
        entityId: seriesId,
        entityType: 'SERIES'
      }
    }
  );
}

}
