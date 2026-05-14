import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponseModel, Application } from '../model/application.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Master {

  // Creating the instamce of our HTTP Client
  constructor( private http: HttpClient){}

  addNewApplication(obj : Application) : Observable<ApiResponseModel> {
    // This is gonna make the API call, and whatever will be the response we will return it
    return this.http.post<ApiResponseModel>("/api/Loan/AddNewApplication", obj);
  }
}
