import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private adminTokenWithoutBearer="eyJhbGciOiJIUzM4NCJ9.eyJyb2xlIjoiQURNSU4iLCJ1c2VySWQiOiI1YWM3NjlkNi05MTA4LTRlZGEtOTc0MC00NmNkZDVhZGVmMDMiLCJzdWIiOiJha3NoaXRoYXJlZGR5YWtraTA5QGdtYWlsLmNvbSIsImlhdCI6MTc2NjE5NTM1MSwiZXhwIjoxNzY2MjgxNzUxfQ.r3tOyUZZ1M3Uw8aapWmWkf6YClvdMnCINr1HIdpmWkgNLoSLK11rIdOkOWxbRYeZ"
    private adminToken = `Bearer ${this.adminTokenWithoutBearer}`;
  
    constructor(private http: HttpClient) {}
  
     private getHeaders() {
      return new HttpHeaders({
        Authorization: this.adminToken
      });
    }

  getUserDetails(userId:String){
    const url=`http://localhost:8080/users/${userId}`
    return this.http.get<any>(url,{
      headers: this.getHeaders()
    })
  }

  getUsersByRole(role:String){
    const url = `http://localhost:8080/users/admin/users?role=${role}`
    return this.http.get<any>(url,{
      headers: this.getHeaders()
    })
  }

  getCreatorSeries(creatorId:String){
    const url = `http://localhost:8080/creator/series?creatorId=${creatorId}`
    return this.http.get<any>(url,{
      headers: this.getHeaders()
    })
  }
  getCreatorEarnings(creatorId:String){
    const url=`http://localhost:8080/creator/${creatorId}/earnings`
    return this.http.get<any>(url,{
      headers: this.getHeaders()
    })
  }

  updateUserStatus(userIds:String[], action:String){
    const url = `http://localhost:8080/users/action`;

    const body = {
      ids: userIds,
      actionType: action
    };

    return this.http.post<any>(url, body, {
      headers: this.getHeaders()
    });
  }
}
