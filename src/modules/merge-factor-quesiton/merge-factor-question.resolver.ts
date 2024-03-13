import { UseGuards } from '@nestjs/common';
import { Resolver } from '@nestjs/graphql';
import { PrismaService } from 'nestjs-prisma';
import { GqlAuthGuard } from 'src/auth/gql-auth.guard';

import { MergeFactorQuestionService } from './merge-factor-question.service';
import { MergeFactorQuestion } from './models/merge-factor-question.model';

@Resolver(() => MergeFactorQuestion)
@UseGuards(GqlAuthGuard)
export class MergeFactorQuestionResolver {
  constructor(
    private mergeFactorQuestionService: MergeFactorQuestionService,
    private prisma: PrismaService
  ) {}
}
