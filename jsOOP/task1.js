const Book = require('./Book');
const EBook = require('./EBook');

const book1 = new Book('1984', 'George Orwell', 1949);
const book2 = new Book('The Hobbit', 'J.R.R. Tolkien', 1937);

book1.printInfo();
book2.printInfo();

const ebook1 = new EBook('Dune', 'Frank Herbert', 1965, 'epub');
ebook1.printInfo();

// Getters and setters
book1.title = 'Nineteen Eighty-Four';
console.log(book1.title);

ebook1.fileFormat = 'pdf';
console.log(ebook1.fileFormat);

// Validation
try {
    book1.year = 'abc';
} catch (error) {
    console.log(error.message);
}

try {
    ebook1.fileFormat = '';
} catch (error) {
    console.log(error.message);
}

// Static method: oldest book
const oldest = Book.findOldest([book1, book2, ebook1]);
oldest.printInfo();

// Static method: Book -> EBook
const converted = EBook.fromBook(book2, 'mobi');
converted.printInfo();
console.log(converted instanceof EBook);
