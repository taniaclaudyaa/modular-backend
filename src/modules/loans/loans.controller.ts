import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { LoansService } from './loans.service.js';
import type { Loan } from './loans.service.js';

@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  // Mengambil seluruh data peminjaman
  @Get()
  findAll(): Loan[] {
    return this.loansService.findAll();
  }

  // Membuat peminjaman buku baru
  @Post()
  create(
    @Body() data: { bookId: number; memberId: number },
  ): Loan {
    return this.loansService.create(data.bookId, data.memberId);
  }

  // Mengembalikan buku berdasarkan ID peminjaman
  @Post(':id/return')
  returnBook(@Param('id', ParseIntPipe) id: number): Loan {
    return this.loansService.returnBook(id);
  }

  // Melihat peminjaman aktif berdasarkan ID anggota
  @Get('member/:memberId/active')
  findActiveByMember(
    @Param('memberId', ParseIntPipe) memberId: number,
  ): Loan[] {
    return this.loansService.findActiveByMember(memberId);
  }
}