class BorrowTransaction {
    constructor(user, book) {
        this.user = user;
        this.book = book;
        this.date = new Date();
        this.isOverdue = false;
    }
}

module.exports = BorrowTransaction;