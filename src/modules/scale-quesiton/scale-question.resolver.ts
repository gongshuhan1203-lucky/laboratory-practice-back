import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
// import { createWriteStream } from 'fs';
import { PrismaService } from 'nestjs-prisma';
import { GqlAuthGuard } from 'src/auth/gql-auth.guard';

import { PaginationArgs } from './dto/pagination.args';
import { QuestionQueryInput } from './dto/question-query.input';
import { UpdateScaleQuestionResponse } from './dto/response';
import { CreateScaleQuestionResponse } from './dto/response';
import {
  ScaleQuestionInput,
  ScaleQuestionUpdateInput,
} from './dto/scale-question.input';
import {
  GetAllScaleQuestionReturnType,
  ScaleQuestion,
} from './models/scale-question.model';
import { ScaleQuestionService } from './scale-question.service';

@Resolver(() => ScaleQuestion)
@UseGuards(GqlAuthGuard)
export class ScaleQuestionResolver {
  constructor(
    private scaleQuestionService: ScaleQuestionService,
    private prisma: PrismaService
  ) {}
  // 创建量表题目信息
  @Mutation(() => CreateScaleQuestionResponse)
  async createScaleQuestion(
    @Args('data')
    scaleQuestion: ScaleQuestionInput
  ): Promise<CreateScaleQuestionResponse> {
    return this.scaleQuestionService.createScaleQuestion(scaleQuestion);
  }
  // 更新量表题目信息
  @Mutation(() => UpdateScaleQuestionResponse)
  async updateScaleQuestion(
    @Args('id')
    id: number,
    @Args('data')
    scaleQuestion: ScaleQuestionUpdateInput
  ): Promise<UpdateScaleQuestionResponse> {
    return this.scaleQuestionService.updateScaleQuestion(id, scaleQuestion);
  }
  // 分页查询量表问题
  @Query(() => GetAllScaleQuestionReturnType)
  async getAllSclaeQuestion(
    @Args('data', { nullable: true }) questionInput: QuestionQueryInput,
    @Args('pagination')
    pagination: PaginationArgs
  ): Promise<{ data: ScaleQuestion[] | null; total: number }> {
    return await this.scaleQuestionService.getAllScaleQuestion(
      questionInput,
      pagination
    );
  }
  // 删除指定问题
  @Mutation(() => ScaleQuestion)
  async deleteScaleQuestionById(
    @Args('id') id: number
  ): Promise<ScaleQuestion> {
    return await this.scaleQuestionService.deleteScaleQuestionById(id);
  }
  // @Mutation(() => String)
  // async uploadImage(
  //   @Args({ name: 'file', type: () => GraphQLUpload })
  //   { createReadStream, filename }: FileUpload
  // ): Promise<string> {
  //   // 指定文件保存的路径和文件名
  //   const path = `./uploads/${filename}`;

  //   // 创建可写流将文件写入磁盘
  //   return new Promise((resolve, reject) =>
  //     createReadStream()
  //       .pipe(createWriteStream(path))
  //       .on('finish', () => resolve(path))
  //       .on('error', (error) => reject(error))
  //   );
  // }
}
