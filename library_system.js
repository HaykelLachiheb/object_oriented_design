// Library Management System - OOD, Factory, Singleton, Observer Patterns

// Abstract User class
class User {
    constructor(id, name) {
        if (new.target === User) throw new Error("Cannot instantiate abstract class User");
        this.id = id;
        this.name = name;
        this.borrowedBooks = [];
    }
    borrowBook(book) {
        this.borrowedBooks.push(book);
    }
    returnBook(book) {
        this.borrowedBooks = this.borrowedBooks.filter(b => b.id !== book.id);
    }
    notify(message) {
        console.log(`Notification for ${this.name}: ${message}`);
    }
}

// Student class
class Student extends User {
    constructor(id, name) {
        super(id, name);
        this.type = "Student";
    }
}

// Teacher class
class Teacher extends User {
    constructor(id, name) {
        super(id, name);
        this.type = "Teacher";
    }
}

// Factory Pattern for User creation
class UserFactory {
    static createUser(type, id, name) {
        switch (type) {
            case "Student": return new Student(id, name);
            case "Teacher": return new Teacher(id, name);
            default: throw new Error("Unknown user type");
        }
    }
}

// Book class
class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.isBorrowed = false;
    }
}

// BorrowTransaction class
class BorrowTransaction {
    constructor(user, book) {
        this.user = user;
        this.book = book;
        this.date = new Date();
        this.isOverdue = false;
    }
}

// Observer Pattern: NotificationService
class NotificationService {
    constructor() {
        this.observers = [];
    }
    register(user) {
        this.observers.push(user);
    }
    notifyAll(message) {
        this.observers.forEach(user => user.notify(message));
    }
    notifyUser(user, message) {
        user.notify(message);
    }
}

// Singleton Pattern for LibrarySystem
class LibrarySystem {
    constructor() {
        if (LibrarySystem.instance) return LibrarySystem.instance;
        this.users = [];
        this.books = [];
        this.transactions = [];
        this.notificationService = new NotificationService();
        LibrarySystem.instance = this;
    }

    static getInstance() {
        if (!LibrarySystem.instance) {
            LibrarySystem.instance = new LibrarySystem();
        }
        return LibrarySystem.instance;
    }

    addUser(type, id, name) {
        const user = UserFactory.createUser(type, id, name);
        this.users.push(user);
        this.notificationService.register(user);
        return user;
    }

    addBook(id, title, author) {
        const book = new Book(id, title, author);
        this.books.push(book);
        return book;
    }

    borrowBook(userId, bookId) {
        const user = this.users.find(u => u.id === userId);
        const book = this.books.find(b => b.id === bookId);
        if (!user || !book || book.isBorrowed) return false;
        book.isBorrowed = true;
        user.borrowBook(book);
        const transaction = new BorrowTransaction(user, book);
        this.transactions.push(transaction);
        return true;
    }

    returnBook(userId, bookId) {
        const user = this.users.find(u => u.id === userId);
        const book = this.books.find(b => b.id === bookId);
        if (!user || !book || !book.isBorrowed) return false;
        book.isBorrowed = false;
        user.returnBook(book);
        // Mark transaction as returned (optional)
        return true;
    }

    viewBorrowedBooks(userId) {
        const user = this.users.find(u => u.id === userId);
        return user ? user.borrowedBooks : [];
    }

    // Simulate overdue notification
    notifyOverdue(userId, bookId) {
        const user = this.users.find(u => u.id === userId);
        const book = this.books.find(b => b.id === bookId);
        if (user && book) {
            this.notificationService.notifyUser(user, `Book \"${book.title}\" is overdue!`);
        }
    }
}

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
