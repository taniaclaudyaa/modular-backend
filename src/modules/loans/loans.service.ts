import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { BooksService } from '../books/books.service.js';
import { MembersService } from '../members/members.service.js';

// Interface untuk menentukan struktur data peminjaman
export interface Loan {
  id: number;
  bookId: number;
  memberId: number;
  loanDate: string;
  returnDate: string | null;
}

// Service untuk mengelola proses peminjaman buku
@Injectable()
export class LoansService {
  private readonly logger = new Logger(LoansService.name);

  private loans: Loan[] = [];

  // Dependency Injection untuk mengakses BooksService dan MembersService
  constructor(
    private readonly booksService: BooksService,
    private readonly membersService: MembersService,
  ) {}

  // Mengambil seluruh data peminjaman
  findAll(): Loan[] {
    return this.loans;
  }

  // Membuat peminjaman buku baru
  create(bookId: number, memberId: number): Loan {
    const book = this.booksService.findOne(bookId);
    this.membersService.findOne(memberId);

    if (book.stock <= 0) {
      throw new BadRequestException('Stok buku tidak tersedia');
    }

    const activeLoans = this.loans.filter(
      (loan) => loan.memberId === memberId && loan.returnDate === null,
    );

    if (activeLoans.length >= 3) {
      throw new BadRequestException(
        'Anggota tidak bisa meminjam lebih dari 3 buku sekaligus',
      );
    }

    book.stock -= 1;

    const newLoan: Loan = {
      id: this.loans.length
        ? Math.max(...this.loans.map((loan) => loan.id)) + 1
        : 1,
      bookId,
      memberId,
      loanDate: new Date().toISOString(),
      returnDate: null,
    };

    this.loans.push(newLoan);
    this.logger.log(`Peminjaman buku berhasil dibuat dengan ID ${newLoan.id}`);

    return newLoan;
  }

  // Mengembalikan buku dan menambah stok
  returnBook(loanId: number): Loan {
    const loan = this.loans.find((item) => item.id === loanId);

    if (!loan) {
      throw new NotFoundException(
        `Peminjaman dengan id ${loanId} tidak ditemukan`,
      );
    }

    if (loan.returnDate !== null) {
      throw new BadRequestException('Buku sudah dikembalikan');
    }

    const book = this.booksService.findOne(loan.bookId);
    book.stock += 1;

    loan.returnDate = new Date().toISOString();
    this.logger.log(`Buku pada peminjaman ${loanId} berhasil dikembalikan`);

    return loan;
  }

  // Mengambil daftar peminjaman aktif berdasarkan anggota
  findActiveByMember(memberId: number): Loan[] {
    this.membersService.findOne(memberId);

    return this.loans.filter(
      (loan) => loan.memberId === memberId && loan.returnDate === null,
    );
  }
}
