import { Component, OnInit } from '@angular/core';
import { StudentService } from '../services/student.service';
import { Student } from '../services/Student';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent implements OnInit {
studData:Student[];

  ngOnInit(): void {
  //  throw new Error('Method not implemented.');
this.serviceObj.getStudentsList().subscribe(
  
  data=>{
   // console.log(data);
    this.studData=data;
  }); 

  }
  constructor(private serviceObj:StudentService)
  {

  }

}
