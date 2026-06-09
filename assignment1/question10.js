/**
 * Question 10 (Easy) — Find Adult Users
letusers= [
{ name:"Ritik", age:20 },
{ name:"Aman", age:16 },
{ name:"Priya", age:25 }
];
Create a function:
getAdults(users)
Return only users whose age is 18 or above.
What is this question asking?
You have:
Array
Objects inside array
Function
Output:
[
{ name:"Ritik", age:20 },
{ name:"Priya", age:25 }
]

Concepts Tested
Array of objects
filter()
Functions
 */
let users= [
{ name:"Ritik", age:20 },
{ name:"Aman", age:16 },
{ name:"Priya", age:25 }
];

function getAdults(users){
    return users.filter((user)=>user.age>=18);
}
console.log("getAdultUsers() = ", getAdults(users))
