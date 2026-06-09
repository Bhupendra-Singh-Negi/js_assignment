/*
Question 3 (Hard) — Most Frequent Number
let numbers= [1,2,3,2,4,2,5,1,1,1];
Find the number that appears the most.
What is this question asking?
You're given an array containing repeated values.
You need to count how many times each number appears and find the highest
one.
Output:
1

Because:
1 appears 4 times
2 appears 3 times

🟢Arrays 2

Concepts Tested
Arrays
Loops
Objects for counting
Problem solving
*/
let numbers= [1,2,3,2,4,2,5,1,1,1];
let max=0, val=0;
let obj={};
for(let i=0;i<numbers.length;i++){
    if(obj[numbers[i]]){
        obj[numbers[i]]++;
        if(obj[numbers[i]]>max){
            val=numbers[i];
            max=obj[numbers[i]];
        }
    }else{
        obj[numbers[i]]=1;
    }
}
console.log(val);
