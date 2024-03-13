import { UseGuards } from '@nestjs/common';
import { Resolver } from '@nestjs/graphql';
import { PrismaService } from 'nestjs-prisma';
import { GqlAuthGuard } from 'src/auth/gql-auth.guard';

import { AnswerService } from './answer.service';
import { Answer } from './models/answer.model';

@Resolver(() => Answer)
@UseGuards(GqlAuthGuard)
export class AnswerResolver {
  constructor(
    private answerService: AnswerService,
    private prisma: PrismaService
  ) {}
}
