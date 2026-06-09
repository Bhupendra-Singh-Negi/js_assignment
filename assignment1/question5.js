/**
 * Question 5 (Moderate) — Print User Information

letuser= {
name:"Ritik",
age:20,
city:"Bhopal"
};

Print:
Name:Ritik
Age:20
City:Bhopal
using a loop.
What is this question asking?
Instead of manually writing:
console.log(user.name);
console.log(user.age);
Loop through the object dynamically.
Concepts Tested
Objects
Object.entries()
for...of
 */
let user= {
name:"Ritik",
age:20,
city:"Bhopal"
};
for(let [key, value] of Object.entries(user) ){
    console.log(`${key}: ${value}`)
}