import { Injectable, NotFoundException } from '@nestjs/common';

// Interface untuk menentukan struktur data anggota
export interface Member {
  id: number;
  name: string;
  email: string;
  memberType: string;
}

// Service untuk mengelola data anggota
@Injectable()
export class MembersService {
  // Penyimpanan data anggota sementara menggunakan array
  private members: Member[] = [
    {
      id: 1,
      name: 'Andi Wijaya',
      email: 'andi@example.com',
      memberType: 'regular',
    },
    {
      id: 2,
      name: 'Budi Santoso',
      email: 'budi@example.com',
      memberType: 'premium',
    },
  ];

  // Mengambil seluruh data anggota
  findAll(): Member[] {
    return this.members;
  }

  // Mengambil satu anggota berdasarkan ID
  findOne(id: number): Member {
    const member = this.members.find((item) => item.id === id);

    if (!member) {
      throw new NotFoundException(
        `Anggota dengan id ${id} tidak ditemukan`,
      );
    }

    return member;
  }

  // Menambahkan anggota baru
  create(data: Omit<Member, 'id'>): Member {
    const newMember: Member = {
      id: this.members.length
        ? Math.max(...this.members.map((member) => member.id)) + 1
        : 1,
      ...data,
    };

    this.members.push(newMember);
    return newMember;
  }
}