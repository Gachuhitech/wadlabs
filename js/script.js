let age=20;
var Course="BBIT";
const university="Strathmore";

/*Redeclare */
/*let age=40;*/
var Course="BBIT";
const university="Strathmore";

/*Reassign */
let age=19;
var Course="BCOM";
const university="Daystar";
var day="6th";

if(true){
let time="11:30";
var day="4th";
const year=2026;
}
console.log(time);

//scope (const,let-block)var,global

//function definition 
//year=2026;

/**
 * Afunction that calculates the area of a rectangle
 * @param {int} height
 * @param {int } width
 * @return {int} area 
 * 
 */

function calculateArea(height,width){
    if(height == null){
        console.log('height missing!')
    }else if (width == null){
        console.log('width missing!')
    }else{
    let area =height*width
    return area 
    }

   // console.log("function calculateArea")
    //alert("Function called/executed")
}
//return a value is NOT printing out
//execution-called
console.log( calculateArea(20,3) ) //one output 60
console.log( calculateArea(20) )// one output width missing
console.log( calculateArea() )//height missing or??

// function expression
const add = function(number_1,number_2){
    return number_1+ number_2
}
console.log(add( 4 ,2))

//arrow functions
const multiply =(x,y) =>x*y;

console.log(multiply(2,5));