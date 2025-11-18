# 📚 Book Organizer

A simple JavaScript project that demonstrates how to organize, filter, and sort a collection of books using callback functions and array methods.  

This project is perfect for beginners learning **higher-order functions**, **sorting**, **filtering**, and working with **arrays of objects** in JavaScript.  

---

## ✨ Features

- 📖 Stores a catalog of books as an array of objects  
- 🧮 Extracts book release years  
- 🔄 Sorts books using a custom callback (`sortByYear`)  
- 🎯 Filters books written **after** a specific year  
- 📚 Produces a new `filteredBooks` collection  
- 🗂 Sorts the filtered books in **ascending** order by their publication year  

---

## 🔍 User Stories

This project satisfies the following user stories:

- ✔️ There is an array named `books`, containing objects with:
  - `title` (string)
  - `authorName` (string)
  - `releaseYear` (number)
- ✔️ There is a callback function `sortByYear(aBook, bBook)`:
  - Returns **-1** if `aBook.releaseYear < bBook.releaseYear`
  - Returns **1** if `aBook.releaseYear > bBook.releaseYear`
  - Returns **0** if both years are equal
- ✔️ Books written after a given year (e.g., 1950 or 1997) can be filtered into a new array
- ✔️ The filtered results are then sorted in **ascending** order using the same `sortByYear` function

---

## 🗂 Data Structure

Books are stored as an array of objects:

```js
[

    {
      title: "Invisible Man",
      authorName: "Ralph Ellison",
      releaseYear: 1952
    },
    ...
]
```
## 🧠 Core Functions
### 📌 `sortByYear(aBook, bBook)`
A callback function used for sorting

### 📌 `filterByYear(catalog, year)`
Filters out books released after the given year

## ⚙️ Example Flow
### 1. Filter books written after 1997
```js
const filteredBooks = filterByYear(books, 1997);
```
### 2. Sort them by release year (ascending)
```js
console.log(filteredBooks.sort(sortByYear));
```

## 📦 Technologies Used
- JavaScript (ES6+)

- Arrays and Objects

- Higher-order functions (`map`, `filter`, `sort`)

## 📝 License
This project is licensed under the MIT License.
