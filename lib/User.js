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

module.exports = User;