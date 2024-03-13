import { Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { PrismaService } from 'nestjs-prisma';
import { v4 as uuid } from 'uuid';

import type { CreateDiagnosticInput } from './dto/create-diagnostic.input';
import type { FindDiagnosticInput } from './dto/find-diagnostic.input';
import type { DiagnosticPaginationInput } from './dto/pagination.input';
import type { UpdateDiagnosticInput } from './dto/update-diagnostic.input';
import type { ScaleDiagnostic } from './models/sacle-diagnostic.model';

@Injectable()
export class ScaleDiagnosticService {
  constructor(private prisma: PrismaService) {}
  // 查询所有的量表诊断信息
  // 根据scaleId和diagnosticInfo进行查询（带分页）
  async findDiagnostics(
    input: FindDiagnosticInput,
    pagination: DiagnosticPaginationInput
  ): Promise<{
    data: ScaleDiagnostic[];
    total: number;
  }> {
    const { scaleIds, diagnosticInfo } = input;
    const { take, skip } = pagination;
    const data = await this.prisma.scaleDiagnosticInfo.findMany({
      where: {
        scaleId: { in: scaleIds },
        diagnosticInfo: {
          contains: diagnosticInfo,
        },
      },
      take,
      skip,
      orderBy: {
        id: 'asc',
      },
    });
    const total = await this.prisma.scaleDiagnosticInfo.count({
      where: { scaleId: { in: scaleIds }, diagnosticInfo },
    });
    return { data, total };
  }
  // 创建新的量表诊断信息
  async createDiagnostic(
    input: CreateDiagnosticInput
  ): Promise<ScaleDiagnostic> {
    const data = {
      ...input,
      uuid: uuid(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    console.log(data);
    return await this.prisma.scaleDiagnosticInfo.create({ data });
  }
  // 根据id删除单条量表诊断信息
  async deleteDiagnostic(
    input: Prisma.ScaleWarningWhereUniqueInput
  ): Promise<ScaleDiagnostic> {
    const { id } = input;
    return await this.prisma.scaleDiagnosticInfo.delete({ where: { id } });
  }
  // 根据id更新单条量表诊断信息
  async updateDiagnostic(
    id: number,
    input: UpdateDiagnosticInput
  ): Promise<ScaleDiagnostic> {
    try {
      const data = {
        ...input,
        updatedAt: new Date(),
      };
      return await this.prisma.scaleDiagnosticInfo.update({
        where: { id },
        data,
      });
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }
}
