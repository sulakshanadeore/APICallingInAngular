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
 constructor(private serviceObj:StudentService)
  {

  }

  ngOnInit(): void {
  //  throw new Error('Method not implemented.');
this.serviceObj.getStudentsList().subscribe(
  
  data=>{
   // console.log(data);
    this.studData=data;
  }); 

  }

  add()
{
  const newStud:Student={

    "studName": "Radhika",
  "birthDate": new Date("2025-09-04T03:20:00"),
  "city": "Pune"
}; 
this.serviceObj.newStudent(newStud).subscribe(()=>this.ngOnInit());

}

update(stud:Student)
{
 const updatedStud:Student={
"rollNo":11,
    "studName": "Radha",
  "birthDate": new Date("2025-09-04T03:20:00"),
  "city": "Mumbai"
}; 

  this.serviceObj.editStudent(stud.rollNo,updatedStud).subscribe(()=>this.ngOnInit());
}

delete(stud:Student)
{
  this.serviceObj.deleteStudent(stud.rollNo).subscribe(()=>this.ngOnInit());
}



}
