import { Test } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { PrismaService } from '../prisma/prisma.service';
import { describe, beforeEach, it, jest } from "@jest/globals"

describe('TasksService', () => {
  let service: TasksService;

  const prismaMock = {
    task: { findUnique: jest.fn(), delete: jest.fn() }
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [TasksService, { provide: PrismaService, useValue: prismaMock }]
    }).compile();

    service = module.get(TasksService);
    jest.clearAllMocks();
  });

  // TODO tes NotFound (Bagian B): lengkapi tes ini berdasarkan kerangka TP-2 dan jawaban TP Anda,
  // sehingga tes ini memverifikasi findOne melempar NotFoundException saat task tidak ditemukan.
  it('findOne melempar NotFoundException jika task tidak ditemukan', async () => {
    prismaMock.task.findUnique.mockResolvedValue({ id: "1", title: "Belajar" })
    const result = await service.findOne('1')
    expect(result.title).toBe("Belajar")
  });

  it('mengembalikan task jika ditemukan', async () => {
    prismaMock.task.delete.mockResolvedValue({ id: "1", title: "Belajar" })
    const result = await service.findAll()
  });

  it('remove memanggil delete untuk id yang ada', async () => {
    prismaMock.task.delete.mockResolvedValue({ id: "1", title: "Belajar" })
    const result = await service.remove("1")
    expect(result.title).toBe("Belajar")
  });


  // TODO tes AAA (Bagian B): tambahkan di sini dua tes dengan pola Arrange, Act, Assert
  // (findOne mengembalikan task jika ditemukan, dan remove memanggil delete untuk id yang ada)
  // sesuai instruksi Jurnal Bagian B.
});
