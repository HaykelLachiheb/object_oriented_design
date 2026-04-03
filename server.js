const LibrarySystem = require('./lib/LibrarySystem');
const http = require('http');

const library = LibrarySystem.getInstance();
library.users = [];
library.books = [];
library.transactions = [];
library.notificationService.observers = [];

const alice = library.addUser("Student", 1, "Alice");
const bob = library.addUser("Teacher", 2, "Bob");
const book1 = library.addBook(101, "1984", "George Orwell");
const book2 = library.addBook(102, "Brave New World", "Aldous Huxley");

library.borrowBook(1, 101); // Alice borrows 1984
library.borrowBook(2, 102); // Bob borrows Brave New World

library.notifyOverdue(1, 101); // Notify Alice her book is overdue
library.returnBook(1, 101); // Alice returns 1984

function renderBooks(books) {
    if (!books.length) return '<em>None</em>';
    return '<ul>' + books.map(b => `<li>${b.title} by ${b.author}</li>`).join('') + '</ul>';
}

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Library Management System</title>
            <style>
                body {
                    font-family: 'Segoe UI', Arial, sans-serif;
                    background: #f4f6fb;
                    margin: 0;
                    padding: 0;
                }
                .container {
                    max-width: 700px;
                    margin: 40px auto;
                    background: #fff;
                    border-radius: 12px;
                    box-shadow: 0 4px 24px rgba(0,0,0,0.08);
                    padding: 32px 40px 40px 40px;
                }
                h1 {
                    color: #2d3a4b;
                    text-align: center;
                    margin-bottom: 32px;
                }
                h2 {
                    color: #4a5a6a;
                    border-bottom: 1px solid #e0e6ed;
                    padding-bottom: 6px;
                    margin-top: 32px;
                }
                ul {
                    padding-left: 20px;
                }
                li {
                    margin-bottom: 6px;
                }
                .notification {
                    background: #fffbe6;
                    border-left: 4px solid #ffd700;
                    padding: 12px 18px;
                    margin: 12px 0 0 0;
                    border-radius: 6px;
                    color: #7a6a00;
                }
                em {
                    color: #b0b8c1;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Library Management System</h1>
                <h2>Alice's Books</h2>
                ${renderBooks(library.viewBorrowedBooks(1))}
                <h2>Bob's Books</h2>
                ${renderBooks(library.viewBorrowedBooks(2))}
                <h2>Notifications</h2>
                <div class="notification">Notification for Alice: Book "1984" is overdue!</div>
            </div>
        </body>
        </html>
    `);
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});
