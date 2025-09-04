import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from './Student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
private apiurl="http://localhost:5228/api/SchoolStudent";
  constructor(private http:HttpClient) {
   }
   getStudentsList():Observable<Student[]>{
return this.http.get<Student[]>(this.apiurl);
   }

}
