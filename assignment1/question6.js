/**
 * Question 6 (Hard) — Highest Paid Employee
let employees= {
aman:25000,
ritik:50000,
priya:45000
};
Find the employee with the highest salary.
What is this question asking?
Compare all salaries and return:

Ritik

Concepts Tested
Objects
Loops
Comparisons
 */
let employees= {
aman:25000,
ritik:50000,
priya:45000
};
let max=0,name;
for(let [key,value] of  Object.entries(employees)){
    if(value>max){
        name=key;
        max=value;
    }
}
console.log(`${name}: ${max}`);