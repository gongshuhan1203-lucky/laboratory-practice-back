import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class ScaleQuestionInput {
  @Field(() => String)
  name: string;

  @Field(() => Int)
  scaleTypeId: number;

  @Field(() => String)
  scaleName: string;

  @Field(() => String, { nullable: true })
  questionCode?: string;

  @Field(() => String, { nullable: true })
  questionImg?: string | null;

  @Field(() => String, { nullable: true })
  answerGroupCode?: string | null;

  @Field(() => Int)
  isMultiSelect: number;

  @Field(() => Int, { nullable: true })
  timeLimit?: number | null;

  @Field(() => String, { nullable: true })
  remark?: string | null;
}
@InputType()
export class ScaleQuestionUpdateInput {
  id: number;

  @Field(() => Int)
  scaleTypeId: number;

  @Field(() => String)
  scaleName: string;

  @Field(() => String)
  name?: string;

  @Field(() => String, { nullable: true })
  questionCode?: string;

  @Field(() => String, { nullable: true })
  questionImg?: string | null;

  @Field(() => String, { nullable: true })
  answerGroupCode?: string | null;

  @Field(() => Int)
  isMultiSelect?: number;

  @Field(() => Int, { nullable: true })
  timeLimit?: number | null;

  @Field(() => String, { nullable: true })
  remark?: string | null;

  createdAt: Date;
}
