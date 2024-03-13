import { Injectable } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';

import type { ScaleTypeReturnType } from './dto/scaleType-returnType';
import type { ScaleType } from './models/scale-type.models';

@Injectable()
export class ScaleTypeService {
  constructor(private prisma: PrismaService) {}
  async findScaleTypes(): Promise<ScaleType[]> {
    return await this.prisma.scaleType.findMany();
  }

  async getScaleTypes(): Promise<ScaleType[]> {
    const scaleTypes = await this.prisma.scaleType.findMany();
    return scaleTypes;
  }
  async getAllScaleTypeAndName(): Promise<ScaleTypeReturnType> {
    try {
      const scaleTypes = await this.prisma.scaleType.findMany({});
      return { data: scaleTypes };
    } catch (e) {
      console.log(e);
      // 可以选择抛出异常或返回适当的错误信息
      throw new Error('无法获取量表类型和名称数据');
    }
  }
}
