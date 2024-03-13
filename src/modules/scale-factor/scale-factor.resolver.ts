import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

import { Scale } from '../scale/models/scale.model';
import { ScaleType } from '../scale-type/models/scale-type.models';
import { CreacteFactorInput } from './dto/create-factor.input';
import { GetFactorListInput } from './dto/get-factor-list.input';
import type { GetScaleNameInput } from './dto/scaleName.input';
import type { GetScaleTypeInput } from './dto/scaleType.input';
import { ScaleFactor } from './models/scale-factor.model';
import { ScaleFactorService } from './scale-factor.service';

@Resolver(() => ScaleFactor)
export class ScaleFactorResolver {
  constructor(private readonly scaleFactor: ScaleFactorService) {}

  // 获取因子列表
  @Query(() => [ScaleFactor])
  async getFactorList(
    @Args('data') data: GetFactorListInput
  ): Promise<ScaleFactor[]> {
    const factorList = await this.scaleFactor.getFactorList(data);
    return factorList;
  }
  // 获取因子总数量
  @Query(() => Number)
  async getFactorNumber(
    @Args('data') data: GetFactorListInput
  ): Promise<number> {
    const factorNumber = await this.scaleFactor.getFactorNumber(data);
    return factorNumber;
  }
  // 获取量表类型
  @Query(() => [ScaleType])
  async getScaleType(): Promise<GetScaleTypeInput[]> {
    const scaleType = await this.scaleFactor.getScaleType();
    return scaleType;
  }
  // 获取量表名称
  @Query(() => [Scale])
  async getScaleName(): Promise<GetScaleNameInput[]> {
    const scaleName = await this.scaleFactor.getScaleName();
    return scaleName;
  }
  // 添加与修改因子
  @Mutation(() => ScaleFactor)
  async addFactor(
    @Args('data') data: CreacteFactorInput
  ): Promise<ScaleFactor> {
    const result = await this.scaleFactor.addFactor(data);
    return result;
  }
  // 获取因子信息
  @Query(() => ScaleFactor)
  async getFactor(@Args('data') data: string): Promise<ScaleFactor | null> {
    return await this.scaleFactor.getFactor(data);
  }
  // 获取因子所属的量表类型
  @Query(() => Number)
  async getFactorScaleType(
    @Args('data') data: string
  ): Promise<number | undefined> {
    const result = await this.scaleFactor.getFactorScaleType(data);
    return result;
  }
  // 删除因子
  @Mutation(() => ScaleFactor)
  async deleteFactor(@Args('data') data: string): Promise<ScaleFactor> {
    const result = await this.scaleFactor.deleteFactor(data);
    return result;
  }
}
