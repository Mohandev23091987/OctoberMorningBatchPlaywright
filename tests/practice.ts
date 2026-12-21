// typescript

// static typing => user is going to give datatype while writing the code
// let amount2:number =  2000;
//    amount2 = "dev";

// //inference
// // your typescript compiler will give the data type
// let sal = 5000;  // sal:number 

// sal = true;



function add(a:number,b:number):number{
    return a+b;
}

add(2,3)

// add(2,"dev")

//data types


let empname:string ='Dev';
let empage:number = 55;
let isActive:boolean = true;
let companyTurnOver:BigInt = 66565675765765765n;

//special datatypes

//any 

let empID:string|number = 1234;

//unknown  
// you can store anything here
// but before performing operation you need to do typecheck

let value:unknown = 'Mohan Dev'
if(typeof value === "string")
value.toUpperCase()

//never

//void

function greet123(personName:string):void{
    console.log('Hello good morning ',personName)
}

greet123('Mohan Dev')

//union   => | 

let instructorID:string|number|boolean ;  // or

instructorID = 'ID123';

// you can restrict variable values to specific values
//literal types

let examResult :"Pass"|"Fail";
let marks:number;
marks = 75;

if(marks > 35)
    examResult = "Pass";
else
    examResult = 'Fail';
    

//enum

//arrays

let numarray:number[] = [10,20,30]
let stringarray:string[] = ['Dev','Vinod']

//Tuple 

let employee :[number,string,string,boolean];

employee = [101,'Dev','Bengaluru',true]

//object notation
let studentObject:{
    id:number,
    name:string,
    address:string,
    active:boolean
}= {
    id:123,name:'Dev',address:'Bengaluru',
    active:true
}

let student:number = 123;




//access modifiers 
//interfaces
//enums


function fecthDataBase():never{
    throw new Error('timeout not able to fetch values')
}

// typescript => tsc => practice.ts  => practice.js => javascript engine => output  



let IDPerson : number|string;




// type alais 

let instructorID123:string|number ;

type InstuctorType = string|number;

let empid:InstuctorType;
empid = 123;
empid ='Dev'


let num1:number


let numarray2:number[];
numarray2 = [2,3,3,4,5,6]



let stringarray2:string[];
let array3:any[];



//pageclasses 

//fixtures ,hooks

//utilites

//scripts

let employee3 :[number,string,string,boolean];
employee3 = [101,'Dev','Bengaluru',true]

console.log(typeof employee3)



let a:number;
a=200;  // a:number   //inference

console.log(typeof a)

