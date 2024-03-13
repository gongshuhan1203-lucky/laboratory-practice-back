import { Injectable } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';

@Injectable()
export class AnswerService {
  constructor(private prisma: PrismaService) {}
}
