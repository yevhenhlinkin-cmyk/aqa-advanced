class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }

    get title() {
        return this._title;
    }

    set title(value) {
        if (typeof value !== 'string' || value.trim() === '') {
            throw new Error('Title must be a non-empty string');
        }
        this._title = value;
    }

    get author() {
        return this._author;
    }

    set author(value) {
        if (typeof value !== 'string' || value.trim() === '') {
            throw new Error('Author must be a non-empty string');
        }
        this._author = value;
    }

    get year() {
        return this._year;
    }

    set year(value) {
        if (!Number.isInteger(value) || value > new Date().getFullYear()) {
            throw new Error('Year must be an integer not greater than the current year');
        }
        this._year = value;
    }

    printInfo() {
        console.log(`Title: ${this.title}, Author: ${this.author}, Year: ${this.year}`);
    }

    static findOldest(books) {
        if (!Array.isArray(books) || books.length === 0) {
            throw new Error('Books must be a non-empty array');
        }
        return books.reduce((oldest, book) => (book.year < oldest.year ? book : oldest));
    }
}

module.exports = Book;
