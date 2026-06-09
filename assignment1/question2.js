/** 
 Question 2 (Moderate) — Student Average
let marks= [80,90,70,85,95];
Calculate the average marks of all students.
What is this question asking?
A teacher has marks of students stored inside an array.

🟢Arrays 1

You need to:
1. Find total marks.
2. Divide by number of students.
Output:
84

Concepts Tested
Arrays
reduce()
length property
*/
let marks= [80,90,70,85,95];
let sum=marks.reduce((acc,val)=>acc+val,0);
console.log(sum/marks.length)