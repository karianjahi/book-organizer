/*
A book organizer
USER STORIES:
- We have an array of objects named books where each object in the array has a string `title`, another string `authorName`, and a number `releaseYear`.

- The books array has a minimum of three objects.

- There is a callback function named `sortByYear` that accepts two books as parameter for sorting the array.

- The `sortByYear` function returns -1 if the `releaseYear` of the first book is smaller than that of the second book.

- The `sortByYear` function returns 1 if the `releaseYear` of the first book is bigger than that of the second book.

- The `sortByYear` function returns 0 if both `releaseYear` values are equal.

- We filter out books written after a certain year such as 1950 from the books array and save the filtered array in a new array named `filteredBooks`.

- No books sorting in the `filteredBooks` array according to their releaseYear in ascending order. 
*/

// create an array of books
books = [
  { "title": "Invisible Man", "authorName": "Ralph Ellison", "genre": "Fiction", "releaseYear": 1952 },
  { "title": "The Strange Bride", "authorName": "Grace Ogot", "genre": "Folklore/Fiction", "releaseYear": 1989 },
  { "title": "A Grain of Wheat", "authorName": "Ngũgĩ wa Thiong’o", "genre": "Historical Fiction", "releaseYear": 1967 },
  { "title": "Love in the Time of Cholera", "authorName": "Gabriel García Márquez", "genre": "Romance/Magic Realism", "releaseYear": 1985 },
  { "title": "Anthills of the Savannah", "authorName": "Chinua Achebe", "genre": "Political Fiction", "releaseYear": 1987 },
  { "title": "A Thousand Splendid Suns", "authorName": "Khaled Hosseini", "genre": "Historical Fiction", "releaseYear": 2007 },
  { "title": "The Other Woman", "authorName": "Grace Ogot", "genre": "Short Stories", "releaseYear": 1976 },
  { "title": "The Handmaid’s Tale", "authorName": "Margaret Atwood", "genre": "Dystopian", "releaseYear": 1985 },
  { "title": "Go Set a Watchman", "authorName": "Harper Lee", "genre": "Fiction", "releaseYear": 2015 },
  { "title": "The Road", "authorName": "Cormac McCarthy", "genre": "Post-apocalyptic Fiction", "releaseYear": 2006 },
  { "title": "The Fellowship of the Ring", "authorName": "J.R.R. Tolkien", "genre": "Fantasy", "releaseYear": 1954 },
  { "title": "Purple Hibiscus", "authorName": "Chimamanda Ngozi Adichie", "genre": "Fiction", "releaseYear": 2003 },
  { "title": "Crime and Punishment", "authorName": "Fyodor Dostoevsky", "genre": "Psychological Fiction", "releaseYear": 1866 },
  { "title": "The Promised Land", "authorName": "Grace Ogot", "genre": "Fiction", "releaseYear": 1966 },
  { "title": "Animal Farm", "authorName": "George Orwell", "genre": "Political Satire", "releaseYear": 1945 },
  { "title": "Things Fall Apart", "authorName": "Chinua Achebe", "genre": "Fiction", "releaseYear": 1958 },
  { "title": "The River Between", "authorName": "Ngũgĩ wa Thiong’o", "genre": "Fiction", "releaseYear": 1965 },
  { "title": "The Alchemist", "authorName": "Paulo Coelho", "genre": "Fiction", "releaseYear": 1988 },
  { "title": "Beloved", "authorName": "Toni Morrison", "genre": "Historical Fiction", "releaseYear": 1987 },
  { "title": "The Brothers Karamazov", "authorName": "Fyodor Dostoevsky", "genre": "Philosophical Fiction", "releaseYear": 1880 },
  { "title": "Native Son", "authorName": "Richard Wright", "genre": "Fiction", "releaseYear": 1940 },
  { "title": "Devil on the Cross", "authorName": "Ngũgĩ wa Thiong’o", "genre": "Fiction", "releaseYear": 1980 },
  { "title": "One Hundred Years of Solitude", "authorName": "Gabriel García Márquez", "genre": "Magic Realism", "releaseYear": 1967 },
  { "title": "Emma", "authorName": "Jane Austen", "genre": "Romance", "releaseYear": 1815 },
  { "title": "The Promised Land", "authorName": "Grace Ogot", "genre": "Fiction", "releaseYear": 1966 },
  { "title": "Petals of Blood", "authorName": "Ngũgĩ wa Thiong’o", "genre": "Political Fiction", "releaseYear": 1977 },
  { "title": "Siddhartha", "authorName": "Hermann Hesse", "genre": "Philosophical Fiction", "releaseYear": 1922 },
  { "title": "Americanah", "authorName": "Chimamanda Ngozi Adichie", "genre": "Fiction", "releaseYear": 2013 },
  { "title": "The Catcher in the Rye", "authorName": "J.D. Salinger", "genre": "Fiction", "releaseYear": 1951 },
  { "title": "The Fellowship of the Ring", "authorName": "J.R.R. Tolkien", "genre": "Fantasy", "releaseYear": 1954 },
  { "title": "The Kite Runner", "authorName": "Khaled Hosseini", "genre": "Historical Fiction", "releaseYear": 2003 },
  { "title": "No Longer at Ease", "authorName": "Chinua Achebe", "genre": "Fiction", "releaseYear": 1960 },
  { "title": "Franny and Zooey", "authorName": "J.D. Salinger", "genre": "Fiction", "releaseYear": 1961 },
  { "title": "Arrow of God", "authorName": "Chinua Achebe", "genre": "Fiction", "releaseYear": 1964 },
  { "title": "Pride and Prejudice", "authorName": "Jane Austen", "genre": "Romance", "releaseYear": 1813 },
  { "title": "Blood Meridian", "authorName": "Cormac McCarthy", "genre": "Western Fiction", "releaseYear": 1985 },
  { "title": "To Kill a Mockingbird", "authorName": "Harper Lee", "genre": "Fiction", "releaseYear": 1960 },
  { "title": "Oryx and Crake", "authorName": "Margaret Atwood", "genre": "Dystopian", "releaseYear": 2003 },
  { "title": "The Hobbit", "authorName": "J.R.R. Tolkien", "genre": "Fantasy", "releaseYear": 1937 },
  { "title": "Song of Solomon", "authorName": "Toni Morrison", "genre": "Fiction", "releaseYear": 1977 },
  { "title": "Not Yet Uhuru", "authorName": "Oginga Odinga", "genre": "Autobiography/Political History", "releaseYear": 1967 },
  { "title": "Weep Not, Child", "authorName": "Ngũgĩ wa Thiong’o", "genre": "Fiction", "releaseYear": 1964 },
  { "title": "A Man of the People", "authorName": "Chinua Achebe", "genre": "Political Fiction", "releaseYear": 1966 },
  { "title": "Tender Is the Night", "authorName": "F. Scott Fitzgerald", "genre": "Fiction", "releaseYear": 1934 },
  { "title": "The Great Gatsby", "authorName": "F. Scott Fitzgerald", "genre": "Fiction", "releaseYear": 1925 },
  { "title": "1984", "authorName": "George Orwell", "genre": "Dystopian", "releaseYear": 1949 },
  { "title": "Half of a Yellow Sun", "authorName": "Chimamanda Ngozi Adichie", "genre": "Historical Fiction", "releaseYear": 2006 },
  { "title": "Land Without Thunder", "authorName": "Grace Ogot", "genre": "Short Stories", "releaseYear": 1968 },
  { "title": "A Farewell to Arms", "authorName": "Ernest Hemingway", "genre": "War Fiction", "releaseYear": 1929 },
  { "title": "The Old Man and the Sea", "authorName": "Ernest Hemingway", "genre": "Fiction", "releaseYear": 1952 }
];
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
// Create a sortByYear function
const sortByYear = (catalog) => {
    
}
