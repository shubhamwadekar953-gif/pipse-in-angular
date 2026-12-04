import { Component } from '@angular/core';
import { Iemp } from 'src/pipse/pipse';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
 
    title : string = "Lorem ashubhsm hduihe  bhjcb beejcbjicbewgeifgeif ef3 fp3ruf3f 3 fu3ouf32uf  3f"


  empArray : Array<Iemp> = [
    
    {
        id: 1,
        fName: "Rahul",
        lName: "Sharma",
        email: "rahul@gmail.com",
        age: 25,
        department: "IT",
        salary: 35000,
        city: "Pune",
        DateOfJoining : new Date('2020-01-15')
    },
    {
        id: 2,
        fName: "Amit",
        lName: "Verma",
        email: "amit@gmail.com",
        age: 28,
        department: "HR",
        salary: 40000,
        city: "Mumbai",
        DateOfJoining : new Date('2020-08-17')
    },
    {
        id: 3,
        fName: "Priya",
        lName: "Patil",
        email: "priya@gmail.com",
        age: 24,
        department: "Finance",
        salary: 30000,
        city: "Nagpur",
        DateOfJoining : new Date('2020-02-28')
    },
    {
        id: 4,
        fName: "Sneha",
        lName: "Reddy",
        email: "sneha@gmail.com",
        age: 26,
        department: "IT",
        salary: 45000,
        city: "Hyderabad",
        DateOfJoining : new Date('2020-01-30')
    },
    {
        id: 5,
        fName: "Karan",
        lName: "Singh",
        email: "karan@gmail.com",
        age: 30,
        department: "Marketing",
        salary: 50000,
        city: "Delhi",
        DateOfJoining : new Date('2020-09-29')
    },
    {
        id: 6,
        fName: "Pooja",
        lName: "Deshmukh",
        email: "pooja@gmail.com",
        age: 23,
        department: "HR",
        salary: 28000,
        city: "Pune",
        DateOfJoining : new Date('2020-01-17')
    },
    {
        id: 7,
        fName: "Vikas",
        lName: "Yadav",
        email: "vikas@gmail.com",
        age: 27,
        department: "IT",
        salary: 42000,
        city: "Bengaluru",
        DateOfJoining : new Date('2020-02-19')
    },
    {
        id: 8,
        fName: "Neha",
        lName: "Kulkarni",
        email: "neha@gmail.com",
        age: 29,
        department: "Finance",
        salary: 38000,
        city: "Mumbai",
        DateOfJoining : new Date('2020-08-17')
    },
    {
        id: 9,
        fName: "Rohit",
        lName: "Jadhav",
        email: "rohit@gmail.com",
        age: 31,
        department: "Sales",
        salary: 55000,
        city: "Hyderabad",
        DateOfJoining : new Date('2020-04-1')
    },
    {
        id: 10,
        fName: "Anjali",
        lName: "Patil",
        email: "anjali@gmail.com",
        age: 25,
        department: "Marketing",
        salary: 32000,
        city: "Nagpur",
        DateOfJoining : new Date('2020-12-03')
    }
];

  



}
