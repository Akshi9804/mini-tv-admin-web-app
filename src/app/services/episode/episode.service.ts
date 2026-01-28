import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EpisodeService {
  private baseUrl = 'http://localhost:8080/admin';
  private adminTokenWithoutBearer="eyJhbGciOiJIUzM4NCJ9.eyJyb2xlIjoiQURNSU4iLCJ1c2VySWQiOiI1YWM3NjlkNi05MTA4LTRlZGEtOTc0MC00NmNkZDVhZGVmMDMiLCJzdWIiOiJha3NoaXRoYXJlZGR5YWtraTA5QGdtYWlsLmNvbSIsImlhdCI6MTc2NjE5NTM1MSwiZXhwIjoxNzY2MjgxNzUxfQ.r3tOyUZZ1M3Uw8aapWmWkf6YClvdMnCINr1HIdpmWkgNLoSLK11rIdOkOWxbRYeZ"
  private adminToken = `Bearer ${this.adminTokenWithoutBearer}`;

  constructor(private http: HttpClient) { }

  private getHeaders() {
      return new HttpHeaders({
        Authorization: this.adminToken
      });
    }
    
  getViewsAndEarnings(videoId: string) {
  return this.http.get<any>(
    `http://localhost:8080/earnings`,
    {
      headers: this.getHeaders(),
      params: {
        entityId: videoId,
        entityType: 'VIDEO'
      }
    }
  );
}

  getLikesCount(videoId: string) {
    return this.http.get<number>(
      `http://localhost:8080/likes/count`,
      {
        headers: this.getHeaders(),
        params: {
          entityId: videoId,
          entityType: 'VIDEO'
        }
      }
    );
  }

  updateVideoStatus(videoId:String,action:String){
    const url = `http://localhost:8080/admin/videos`;

    const body = {
      id: videoId,
      action: action
    };

    return this.http.put<any>(url, body, {
      headers: this.getHeaders()
    });
  }
}
