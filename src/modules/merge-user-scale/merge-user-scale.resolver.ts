import { UseGuards } from '@nestjs/common';
import { Resolver } from '@nestjs/graphql';
import { PrismaService } from 'nestjs-prisma';
import { GqlAuthGuard } from 'src/auth/gql-auth.guard';

import { MergeUserScaleService } from './merge-user-scale.service';
import { MergeUserScale } from './models/merge-user-scale.model';

@Resolver(() => MergeUserScale)
@UseGuards(GqlAuthGuard)
export class MergeUserScaleResolver {
  constructor(
    private mergeUserScaleService: MergeUserScaleService,
    private prisma: PrismaService
  ) {}
}
