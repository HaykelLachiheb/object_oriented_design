const UserFactory = require('./UserFactory');
const Book = require('./Book');
const BorrowTransaction = require('./BorrowTransaction');
const NotificationService = require('./NotificationService');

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
        return true;
    }

    viewBorrowedBooks(userId) {
        const user = this.users.find(u => u.id === userId);
        return user ? user.borrowedBooks : [];
    }

    notifyOverdue(userId, bookId) {
        const user = this.users.find(u => u.id === userId);
        const book = this.books.find(b => b.id === bookId);
        if (user && book) {
            this.notificationService.notifyUser(user, `Book "${book.title}" is overdue!`);
        }
    }
}

module.exports = LibrarySystem;