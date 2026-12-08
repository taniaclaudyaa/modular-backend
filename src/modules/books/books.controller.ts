import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { BooksService, type Book } from './books.service.js';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  // Mengambil seluruh data buku
  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  // Mengambil satu buku berdasarkan ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Book {
    return this.booksService.findOne(id);
  }

  // Menambahkan buku baru
  @Post()
  create(@Body() data: Omit<Book, 'id'>): Book {
    return this.booksService.create(data);
  }
}