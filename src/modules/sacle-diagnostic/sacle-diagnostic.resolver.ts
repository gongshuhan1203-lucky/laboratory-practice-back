// import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { PrismaService } from 'nestjs-prisma';

import { CreateDiagnosticInput } from './dto/create-diagnostic.input';
// import { GqlAuthGuard } from 'src/auth/gql-auth.guard';
import { FindDiagnosticInput } from './dto/find-diagnostic.input';
import { DiagnosticPaginationInput } from './dto/pagination.input';
import { UpdateDiagnosticInput } from './dto/update-diagnostic.input';
import {
  GetAllScaleDiagnostic,
  ScaleDiagnostic,
} from './models/sacle-diagnostic.model';
import { ScaleDiagnosticService } from './sacle-diagnostic.service';

@Resolver(() => ScaleDiagnostic)
// @UseGuards(GqlAuthGuard)
export class ScaleDiagnosticResolver {
  constructor(
    private scaleDiagnosticService: ScaleDiagnosticService,
    private prisma: PrismaService
  ) {}
  // 查询所有的量表诊断信息
  // 根据scaleId和warningResult进行查询（带分页）
  @Query(() => GetAllScaleDiagnostic)
  async scaleDiagnostics(
    @Args('data') input: FindDiagnosticInput,
    @Args('pagination') pagination: DiagnosticPaginationInput
  ): Promise<{
    data: ScaleDiagnostic[];
    total: number;
  }> {
    return this.scaleDiagnosticService.findDiagnostics(input, pagination);
  }
  // 创建新的量表预警信息
  @Mutation(() => ScaleDiagnostic)
  async addScaleDiagnostic(
    @Args('data') data: CreateDiagnosticInput
  ): Promise<ScaleDiagnostic> {
    return this.scaleDiagnosticService.createDiagnostic(data);
  }
  // 根据id删除单条量表诊断
  @Mutation(() => ScaleDiagnostic)
  async deleteDiagnostic(@Args('id') id: number): Promise<ScaleDiagnostic> {
    return this.scaleDiagnosticService.deleteDiagnostic({ id });
  }
  // 根据id更新单条量表诊断
  @Mutation(() => ScaleDiagnostic)
  async updateDiagnostic(
    @Args('id') id: number,
    @Args('data') data: UpdateDiagnosticInput
  ): Promise<ScaleDiagnostic> {
    return this.scaleDiagnosticService.updateDiagnostic(id, data);
  }
}
