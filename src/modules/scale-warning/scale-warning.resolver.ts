import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { PrismaService } from 'nestjs-prisma';
import { GqlAuthGuard } from 'src/auth/gql-auth.guard';

import { CreateWarningInput } from './dto/create-warning.input';
import { FindWarningInput } from './dto/find-warning.input';
import { PaginationInput } from './dto/pagination.input';
import { UpdateWarningInput } from './dto/update-warning.input';
import { GetAllScaleWarning, ScaleWarning } from './models/scale-warning.model';
import { ScaleWarningService } from './scale-warning.service';

@Resolver(() => ScaleWarning)
@UseGuards(GqlAuthGuard)
export class ScaleWarningResolver {
  constructor(
    private scaleWarningService: ScaleWarningService,
    private prisma: PrismaService
  ) {}
  // 创建新的量表预警信息
  @Mutation(() => ScaleWarning)
  async addScaleWarning(
    @Args('data') data: CreateWarningInput
  ): Promise<ScaleWarning> {
    return this.scaleWarningService.createWarning(data);
  }
  // 查询所有的量表预警信息
  // 根据scaleId和warningResult进行查询（带分页）
  @Query(() => GetAllScaleWarning)
  async scaleWarnings(
    @Args('data') input: FindWarningInput,
    @Args('pagination') pagination: PaginationInput
  ): Promise<{
    data: ScaleWarning[];
    total: number;
  }> {
    return this.scaleWarningService.findWarnings(input, pagination);
  }
  // 根据id删除单条量表预警
  @Mutation(() => ScaleWarning)
  async deleteWarning(@Args('id') id: number): Promise<ScaleWarning> {
    return this.scaleWarningService.deleteWarning({ id });
  }
  // 根据id更新单条量表预警
  @Mutation(() => ScaleWarning)
  async updateWarning(
    @Args('id') id: number,
    @Args('data') data: UpdateWarningInput
  ): Promise<ScaleWarning> {
    return this.scaleWarningService.updateWarning(id, data);
  }
}
