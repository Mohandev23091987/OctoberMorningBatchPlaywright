"use strict";
// typescript
// static typing => user is going to give datatype while writing the code
// let amount2:number =  2000;
//    amount2 = "dev";
// //inference
// // your typescript compiler will give the data type
// let sal = 5000;  // sal:number 
// sal = true;
function add(a, b) {
    return a + b;
}
add(2, 3);
// add(2,"dev")
//data types
let empname = 'Dev';
let empage = 55;
let isActive = true;
let companyTurnOver = 66565675765765765n;
//special datatypes
//any 
let empID = 1234;
//unknown  
// you can store anything here
// but before performing operation you need to do typecheck
let value = 'Mohan Dev';
if (typeof value === "string")
    value.toUpperCase();
//never
//void
function greet(personName) {
    console.log('Hello good morning ', personName);
}


//union   => | 
let instructorID;
instructorID = 1234;
// you can restrict variable values to specific values
//literal types
let examResult;
let marks;
marks = 75;
if (marks > 35)
    examResult = "Pass";
else
    examResult = 'Fail';
//enum
//arrays
let numarray = [10, 20, 30];
let stringarray = ['Dev', 'Vinod'];
//Tuple 
let employee;
employee = [101, 'Dev', 'Bengaluru', true];
//object notation
let studentObject = {
    id: 123, name: 'Dev', address: 'Bengaluru',
    active: true
};
let student = 123;
//access modifiers 
//interfaces
//enums
function fecthDataBase() {
    throw new Error('timeout not able to fetch values');
}
// typescript => tsc => practice.ts  => practice.js => javascript engine => output  
