import { Injectable } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';

@Injectable()
export class MergeUserScaleService {
  constructor(private prisma: PrismaService) {}
}
