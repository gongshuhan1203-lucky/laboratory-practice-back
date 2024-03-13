import { Injectable } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';

@Injectable()
export class MergeFactorQuestionService {
  constructor(private prisma: PrismaService) {}
}
