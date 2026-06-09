/**
 * Mini Library Management System
Create:

addBook(title,author)
borrowBook(id)
returnBook(id)
showAvailableBooks()

Books should be stored as:

{
id:1,
title:"Atomic Habits",
author:"James Clear",
borrowed:false
}

What is this question asking?
You need to manage a collection of books.
Tasks:
1. Add new books.
2. Borrow books.
3. Return books.
4. Display available books.
 */
let Books=[];
function addBook(title, author){
    Books.push({
        id:Books.length+1,
        title: title,
        author: author,
        borrowed: false
    })
}
function borrowBook(id){
    Books=Books.map((book)=> book.id==id?{...book,borrowed:true}:book)
}

function returnBook(id){
   Books= Books.map((book)=> (book.id==id) ?{...book,borrowed:false}:book)
}
function showAvailableBooks(){
    for(let book of Books){
        console.log(book.title+" <=> "+book.author);
    }
}
addBook("Atomic Habits","James Clear")
addBook("The Power of Now: Healing with Your Natural Awareness", "Eckhart Tolle")
borrowBook(1)
returnBook(1)
showAvailableBooks()