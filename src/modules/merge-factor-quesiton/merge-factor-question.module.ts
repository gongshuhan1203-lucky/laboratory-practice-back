import { Module } from '@nestjs/common';

import { MergeFactorQuestionResolver } from './merge-factor-question.resolver';
import { MergeFactorQuestionService } from './merge-factor-question.service';

@Module({
  imports: [],
  providers: [MergeFactorQuestionResolver, MergeFactorQuestionService],
})
export class MergeFactorQuestionModule {}
