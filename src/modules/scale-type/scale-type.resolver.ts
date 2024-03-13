import { UseGuards } from '@nestjs/common';
import { Query, Resolver } from '@nestjs/graphql';
import { PrismaService } from 'nestjs-prisma';

import { ScaleTypeReturnType } from './dto/scaleType-returnType';
// import { GqlAuthGuard } from 'src/auth/gql-auth.guard';
import { ScaleType } from './models/scale-type.models';
import { ScaleTypeService } from './scale-type.service';

@Resolver(() => ScaleType)
// @UseGuards(GqlAuthGuard)
export class ScaleTypeResolver {
  constructor(
    private scaleTypeService: ScaleTypeService,
    private prisma: PrismaService
  ) {}
  @Query(() => [ScaleType])
  async scaleTypes(): Promise<ScaleType[]> {
    return this.scaleTypeService.findScaleTypes();
  }

  @Query(() => [ScaleType])
  async getScaleTypes(): Promise<ScaleType[]> {
    const result = await this.scaleTypeService.getScaleTypes();
    return result;
  }
  @Query(() => ScaleTypeReturnType)
  async getAllScaleTypeAndName(): Promise<ScaleTypeReturnType> {
    return await this.scaleTypeService.getAllScaleTypeAndName();
  }
}
