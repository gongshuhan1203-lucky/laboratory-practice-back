import { InputType } from '@nestjs/graphql';

@InputType()
export class QuestionQueryInput {
  scaleTypeId?: number;
  scaleName?: string;
  questionName?: string;
}
