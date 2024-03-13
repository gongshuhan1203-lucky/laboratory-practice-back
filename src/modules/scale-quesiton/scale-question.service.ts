import { Injectable } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { v4 as uuidv4 } from 'uuid';

import { ScaleService } from '../scale/scale.service';
import type { QuestionQueryInput } from './dto/question-query.input';
import type {
  CreateScaleQuestionResponse,
  UpdateScaleQuestionResponse,
} from './dto/response';
import type {
  ScaleQuestionInput,
  ScaleQuestionUpdateInput,
} from './dto/scale-question.input';
import type { ScaleQuestion } from './models/scale-question.model';

@Injectable()
export class ScaleQuestionService {
  constructor(
    private prisma: PrismaService,
    private scaleService: ScaleService
  ) {}
  // 创建量表
  async createScaleQuestion(
    scaleQuestion: ScaleQuestionInput
  ): Promise<CreateScaleQuestionResponse> {
    try {
      const { scaleTypeId, scaleName, ...quetsion } = scaleQuestion;
      // 查询量表，通过名称匹配，名称和类型都匹配了，返回这个量表的id
      const scales = await this.scaleService.getScaleIdByName({
        scaleTypeId: scaleTypeId,
        scaleName: scaleName as string,
      });
      const scaleId = scales.data[0].id;

      if (scales) {
        await this.prisma.scaleQuestion.create({
          data: {
            ...quetsion,
            uuid: uuidv4(),
            scaleId: scaleId,
          },
        });
        return { message: '量表创建成功！', success: true };
      } else {
        return { message: '量表创建失败！', success: false };
      }
    } catch (e) {
      console.log(e);
      throw new Error((e as Error).message);
    }
  }
  // 更新量表
  async updateScaleQuestion(
    id: number,
    scaleQuestion: ScaleQuestionUpdateInput
  ): Promise<UpdateScaleQuestionResponse> {
    try {
      const { scaleTypeId, scaleName, ...quetsion } = scaleQuestion;
      // 查询量表，通过名称匹配，名称和类型都匹配了，返回这个量表的id
      const scales = await this.scaleService.getScaleIdByName({
        scaleTypeId: scaleTypeId,
        scaleName: scaleName as string,
      });
      const scaleId = scales.data[0].id;

      const question = await this.prisma.scaleQuestion.update({
        data: {
          ...quetsion,
          scaleId: scaleId,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        where: {
          id: id,
        },
      });

      const result = {
        id: id,
        quesiton: question,
        message: '量表修改成功!',
        success: true,
      };
      return result;
    } catch (e) {
      console.log(e);
      return {
        id: id,
        message: '量表修改失败!',
        success: false,
      };
    }
  }
  // 获取所有量表
  async getAllScaleQuestion(
    questionInput: QuestionQueryInput,
    pagination: {
      page: number;
      take: number;
    }
  ): Promise<{ data: ScaleQuestion[] | null; total: number }> {
    const { scaleTypeId, scaleName, questionName } = questionInput;

    const scales = await this.scaleService.getScaleIdByName({
      scaleTypeId: scaleTypeId as number,
      scaleName: scaleName as string,
    });

    const scaleIds = scales.data.map((s) => s.id);

    const data = await this.prisma.scaleQuestion.findMany({
      where: {
        scale: {
          id: {
            in: scaleIds,
          },
        },
        name: {
          contains: questionName,
        },
      },
      include: {
        scale: {
          include: {
            scaleType: true,
          },
        },
      },
      skip: (pagination.page - 1) * 10,
      take: pagination.take,
    });

    const total = await this.prisma.scaleQuestion.count({
      where: {
        scale: {
          id: {
            in: scaleIds,
          },
        },
        name: {
          contains: questionName,
        },
      },
    });
    return { data, total };
  }
  // 删除量表
  async deleteScaleQuestionById(id: number): Promise<ScaleQuestion> {
    return await this.prisma.scaleQuestion.delete({
      where: {
        id,
      },
    });
  }
}
