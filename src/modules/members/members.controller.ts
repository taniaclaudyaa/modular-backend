import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { MembersService } from './members.service.js';
import type { Member } from './members.service.js';

@Controller('members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  // Mengambil seluruh data anggota
  @Get()
  findAll(): Member[] {
    return this.membersService.findAll();
  }

  // Mengambil satu anggota berdasarkan ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Member {
    return this.membersService.findOne(id);
  }

  // Menambahkan anggota baru
  @Post()
  create(@Body() data: Omit<Member, 'id'>): Member {
    return this.membersService.create(data);
  }
}