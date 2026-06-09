/**
 * Question 9 (Hard) — Dynamic Sum Function
Create a function:
sum(...numbers)
that can add any amount of numbers.
Example:
sum(1,2,3)
Output:
6

Example:
sum(1,2,3,4,5)
Output:

15

What is this question asking?
The function should not depend on fixed parameters.
It should work for unlimited inputs.
Concepts Tested
Functions
Rest Parameters
reduce()
 */
function sum(...numbers){
    return numbers.reduce((acc, curr)=> acc + curr,0);
}
console.log(sum(1,2,3,4,5))