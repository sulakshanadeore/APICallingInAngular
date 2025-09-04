import { Component, OnInit } from '@angular/core';
import { Observable} from 'rxjs';
@Component({
  selector: 'app-observable-demo',
  templateUrl: './observable-demo.component.html',
  styleUrls: ['./observable-demo.component.css']
})
export class ObservableDemoComponent implements OnInit
 {
  ngOnInit(): void {
 
const myobservableCollection=new Observable<string>(observer=>{
observer.next("FirstValue");
observer.next("SecondValue");
observer.next("Value1");
observer.next("SecondValue2");
observer.next("SecondValue3");
observer.next("SecondValue4");

setTimeout(() => {
  observer.next("Third value after 5s")
  observer.complete();},5000);
});

myobservableCollection.subscribe({
  next:value=>console.log(value),
  error:err=>console.log(err),
  complete:()=>console.log("Completed,Done")
 
  });


  }


  
 }
