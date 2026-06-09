/**
 *Question 12 (Hard) — Student Grade Report
let students= [
{name:"Ritik",marks: [80,90,85]},
{name:"Aman",marks: [50,40,60]}
];
Create a function:
generateReport(students)
Return:

[
{
name:"Ritik",
average:85,
grade:"A"
},
{
name:"Aman",
average:50,
grade:"C"
}
]

What is this question asking?
For every student:
1. Calculate average.
2. Decide grade.
3. Create a new object.
4. Return a new array.
This is extremely close to real-world frontend interview questions.
Concepts Tested
Arrays
Nested Arrays
Objects
Functions
map()
reduce()
Conditional Logic
 */

let students= [
{name:"Ritik",marks: [80,90,85]},
{name:"Aman",marks: [50,40,60]}
];
function generateReport(students){
    return students.map((student)=>{
        student.average=student.marks.reduce((acc,curr)=>curr+acc,0)/3;
        student.grade=(student.average>=60)?"A":(student.average>50)?"B":"C";
        return{
            name:student.name,
            average:student.average,
            grade:student.grade
        }
    })
}
console.log(generateReport(students))