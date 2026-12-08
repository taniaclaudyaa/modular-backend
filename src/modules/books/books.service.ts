import { Injectable, NotFoundException } from '@nestjs/common';

// Interface untuk menentukan struktur data buku
export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  stock: number;
}

// Service untuk mengelola data buku
@Injectable()
export class BooksService {
  // Penyimpanan data buku sementara menggunakan array
  private books: Book[] = [
    {
      id: 1,
      title: 'Laskar Pelangi',
      author: 'Andrea Hirata',
      isbn: '9789793062792',
      stock: 5,
    },
    {
      id: 2,
      title: 'Bumi',
      author: 'Tere Liye',
      isbn: '9786020332956',
      stock: 3,
    },
  ];

  // Mengambil seluruh data buku
  findAll(): Book[] {
    return this.books;
  }

  // Mengambil satu buku berdasarkan ID
  findOne(id: number): Book {
    const book = this.books.find((item) => item.id === id);

    if (!book) {
      throw new NotFoundException(
        `Buku dengan id ${id} tidak ditemukan`,
      );
    }

    return book;
  }

  // Menambahkan buku baru
  create(data: Omit<Book, 'id'>): Book {
    const newBook: Book = {
      id: this.books.length
        ? Math.max(...this.books.map((book) => book.id)) + 1
        : 1,
      ...data,
    };

    this.books.push(newBook);
    return newBook;
  }
}