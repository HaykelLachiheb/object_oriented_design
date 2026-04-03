const LibrarySystem = require('./lib/LibrarySystem');

// Example usage:
const library = LibrarySystem.getInstance();
const alice = library.addUser("Student", 1, "Alice");
const bob = library.addUser("Teacher", 2, "Bob");
const book1 = library.addBook(101, "1984", "George Orwell");
const book2 = library.addBook(102, "Brave New World", "Aldous Huxley");

library.borrowBook(1, 101); // Alice borrows 1984
library.borrowBook(2, 102); // Bob borrows Brave New World

console.log("Alice's books:", library.viewBorrowedBooks(1));
console.log("Bob's books:", library.viewBorrowedBooks(2));

library.notifyOverdue(1, 101); // Notify Alice her book is overdue

library.returnBook(1, 101); // Alice returns 1984
console.log("Alice's books after return:", library.viewBorrowedBooks(1));
