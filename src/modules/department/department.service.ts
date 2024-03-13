import { Injectable } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';

import type { Department } from './models/department.model';

@Injectable()
export class DepartmentService {
  constructor(private prisma: PrismaService) {}
  // 查找所有部门列表
  async findDepartments(): Promise<Department[]> {
    return await this.prisma.department.findMany();
  }
}
