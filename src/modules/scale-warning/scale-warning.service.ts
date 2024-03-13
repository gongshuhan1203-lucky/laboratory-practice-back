import { Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { PrismaService } from 'nestjs-prisma';
import { v4 as uuid } from 'uuid';

import type { CreateWarningInput } from './dto/create-warning.input';
import type { FindWarningInput } from './dto/find-warning.input';
import type { PaginationInput } from './dto/pagination.input';
import type { UpdateWarningInput } from './dto/update-warning.input';
import type { ScaleWarning } from './models/scale-warning.model';

@Injectable()
export class ScaleWarningService {
  constructor(private prisma: PrismaService) {}
  // 创建新的量表预警信息
  async createWarning(input: CreateWarningInput): Promise<ScaleWarning> {
    const data = {
      ...input,
      uuid: uuid(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    console.log(data);
    return await this.prisma.scaleWarning.create({ data });
  }
  // 查询所有的量表预警信息
  // 根据scaleId和warningResult进行查询（带分页）
  async findWarnings(
    input: FindWarningInput,
    pagination: PaginationInput
  ): Promise<{
    data: ScaleWarning[];
    total: number;
  }> {
    const { scaleIds, warningResult } = input;
    const { take, skip } = pagination;
    const data = await this.prisma.scaleWarning.findMany({
      where: {
        scaleId: { in: scaleIds },
        warningResult: {
          contains: warningResult,
        },
      },
      take,
      skip,
      orderBy: {
        id: 'asc',
      },
    });
    const total = await this.prisma.scaleWarning.count({
      where: { scaleId: { in: scaleIds }, warningResult },
    });
    return { data, total };
  }
  // 根据id删除单条量表预警
  async deleteWarning(
    input: Prisma.ScaleWarningWhereUniqueInput
  ): Promise<ScaleWarning> {
    const { id } = input;
    return await this.prisma.scaleWarning.delete({ where: { id } });
  }
  // 根据id更新单条量表预警
  async updateWarning(
    id: number,
    input: UpdateWarningInput
  ): Promise<ScaleWarning> {
    try {
      const data = {
        ...input,
        updatedAt: new Date(),
      };
      return await this.prisma.scaleWarning.update({ where: { id }, data });
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }
}
