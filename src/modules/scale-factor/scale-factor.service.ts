import { Injectable } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { v4 as uuidv4 } from 'uuid';

import type { CreacteFactorInput } from './dto/create-factor.input';
import type { GetFactorListInput } from './dto/get-factor-list.input';
// import type { GetScaleNameInput } from './dto/scaleName.input';
// import type { GetScaleTypeInput } from './dto/scaleType.input';
import type { ScaleFactor } from '.prisma/client';
import type { ScaleType } from '.prisma/client';
import type { Scale } from '.prisma/client';

@Injectable()
export class ScaleFactorService {
  constructor(private readonly prisma: PrismaService) {}
  // 获取因子列表
  async getFactorList(data: GetFactorListInput): Promise<ScaleFactor[]> {
    const { page, factorName, scaleType, scaleName } = data;
    let factorWhere = {};
    // 根据量表类型查询量表，然后根据量表ID查询因子
    if (scaleType) {
      const scale = await this.prisma.scale.findMany({
        where: {
          scaleTypeId: scaleType,
        },
      });
      const scaleIds = scale.map((s) => s.id);
      factorWhere = {
        ...factorWhere,
        AND: [
          {
            scaleId: {
              in: scaleIds,
            },
          },
        ],
      };
    }
    // 根据量表名称查询量表，然后根据量表ID查询因子
    if (scaleName !== '') {
      const scale = await this.prisma.scale.findMany({
        where: {
          name: {
            contains: scaleName,
          },
        },
      });
      const scaleIds = scale.map((s) => s.id);
      factorWhere = {
        ...factorWhere,
        AND: [
          {
            scaleId: {
              in: scaleIds,
            },
          },
        ],
      };
    }
    // 根据因子名称查询
    if (factorName !== '') {
      factorWhere = {
        ...factorWhere,
        name: {
          contains: factorName,
        },
      };
    }
    try {
      const factorList = await this.prisma.scaleFactor.findMany({
        where: factorWhere,
        skip: (page - 1) * 10,
        take: 10,
      });
      return factorList;
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }
  // 获取因子总数量
  async getFactorNumber(data: GetFactorListInput): Promise<number> {
    const { factorName, scaleType, scaleName } = data;
    let factorWhere = {};
    // 根据量表类型查询量表，然后根据量表ID查询因子
    if (scaleType) {
      const scale = await this.prisma.scale.findMany({
        where: {
          scaleTypeId: scaleType,
        },
      });
      const scaleIds = scale.map((s) => s.id);
      factorWhere = {
        ...factorWhere,
        AND: [
          {
            scaleId: {
              in: scaleIds,
            },
          },
        ],
      };
    }
    // 根据量表名称查询量表，然后根据量表ID查询因子
    if (scaleName !== '') {
      const scale = await this.prisma.scale.findMany({
        where: {
          name: {
            contains: scaleName,
          },
        },
      });
      const scaleIds = scale.map((s) => s.id);
      factorWhere = {
        ...factorWhere,
        AND: [
          {
            scaleId: {
              in: scaleIds,
            },
          },
        ],
      };
    }
    // 根据因子名称查询
    if (factorName !== '') {
      factorWhere = {
        ...factorWhere,
        name: {
          contains: factorName,
        },
      };
    }
    try {
      const factorNumber = await this.prisma.scaleFactor.count({
        where: factorWhere,
      });
      return factorNumber;
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }
  // 获取量表类型
  async getScaleType(): Promise<ScaleType[]> {
    try {
      const scaleType = await this.prisma.scaleType.findMany();
      return scaleType;
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }
  // 获取量表名称
  async getScaleName(): Promise<Scale[]> {
    try {
      const scaleName = await this.prisma.scale.findMany();
      return scaleName;
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }
  // 获取因子信息
  async getFactor(uuid: string): Promise<ScaleFactor | null> {
    if (uuid === '') {
      return null;
    }
    try {
      const factor = await this.prisma.scaleFactor.findUnique({
        where: {
          uuid,
        },
      });
      return factor;
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }
  // 获取因子所属的量表类型
  async getFactorScaleType(uuid: string): Promise<number | undefined> {
    try {
      const factor = await this.prisma.scaleFactor.findUnique({
        where: {
          uuid,
        },
      });
      const scaleType = await this.prisma.scale.findUnique({
        where: {
          id: factor?.scaleId,
        },
        select: {
          scaleTypeId: true,
        },
      });
      return scaleType?.scaleTypeId;
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }
  // 添加与修改因子
  async addFactor(data: CreacteFactorInput): Promise<ScaleFactor> {
    const { uuid } = data;
    let factor;
    try {
      if (uuid) {
        factor = await this.prisma.scaleFactor.update({
          data: {
            ...data,
          },
          where: {
            uuid: uuid,
          },
        });
      } else {
        factor = await this.prisma.scaleFactor.create({
          data: {
            ...data,
            uuid: uuidv4(),
          },
        });
      }
      return factor;
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }
  // 删除因子
  async deleteFactor(data: string): Promise<ScaleFactor> {
    try {
      const record = await this.prisma.scaleFactor.findUnique({
        where: {
          uuid: data,
        },
      });
      if (!record) {
        throw new Error('this factor does not exist');
      }
      // 删除merge表
      // const mergeFactorQuestion =
      //   await this.prisma.mergeFactorQuestion.findMany({
      //     where: {
      //       factorId: record.id,
      //     },
      //   });
      // if (mergeFactorQuestion) {
      //   await this.prisma.mergeFactorQuestion.delete({
      //     where: {
      //       factorId: record.id,
      //     },
      //   });
      // }
      const result = await this.prisma.scaleFactor.delete({
        where: {
          uuid: data,
        },
      });
      return result;
    } catch (error) {
      throw new Error((error as Error).message);
    }
  }
}
