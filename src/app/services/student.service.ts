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

   newStudent(studnew:Student)
   {
    let studnew1:Student=new Student();
    studnew1.studName=studnew.studName;
    studnew1.birthDate=studnew.birthDate;
    studnew1.city=studnew.city;
      return this.http.post<Student>(this.apiurl,studnew1);
   }

   editStudent( id:number,studnewdata:Student)
   {
    return this.http.put<void>(`${this.apiurl}/${id}`,studnewdata);
   }

   findStudent(id:number)
   {
return this.http.get<Student>(`${this.apiurl}/${id}`);

   }
   deleteStudent(id:number)
   {

    return this.http.delete<void>(`${this.apiurl}/${id}`);
   }

}
