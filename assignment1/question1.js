/*
Question 1 (Easy) — Find Expensive Products
let prices= [100,250,500,150,700];
Create a new array containing only prices greater than 300.
What is this question asking?
Imagine you're building an e-commerce website.
You only want to show premium products that cost more than ₹300.
Input:
[100,250,500,150,700]
Output:
[500,700]

Concepts Tested
Arrays
filter()
*/
let prices= [100,250,500,150,700];

console.log(prices.filter((val)=>val>300));