import { Module } from '@nestjs/common';

import { ScaleService } from '../scale/scale.service';
import { ScaleQuestionResolver } from './scale-question.resolver';
import { ScaleQuestionService } from './scale-question.service';

@Module({
  imports: [],
  providers: [ScaleQuestionService, ScaleQuestionResolver, ScaleService],
})
export class ScaleQuestionModule {}
