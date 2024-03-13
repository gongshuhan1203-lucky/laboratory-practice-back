import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BaseModel } from 'src/common/models/base.model';
import { Scale, ScaleWithType } from 'src/modules/scale/models/scale.model';

@ObjectType()
export class ScaleQuestion extends BaseModel {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  name: string | null;

  @Field(() => String, { nullable: true })
  questionCode: string | null;

  @Field(() => String, { nullable: true })
  questionImg: string | null;

  @Field(() => String, { nullable: true })
  answerGroupCode: string | null;

  @Field(() => Int)
  isMultiSelect: number;

  @Field(() => Int, { nullable: true })
  timeLimit: number | null;

  @Field(() => String, { nullable: true })
  remark: string | null;

  @Field(() => Scale, { nullable: true })
  scale?: Scale;
}

@ObjectType()
export class ScaleQuestionWithScale extends BaseModel {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  name: string | null;

  @Field(() => String, { nullable: true })
  questionCode: string | null;

  @Field(() => String, { nullable: true })
  questionImg: string | null;

  @Field(() => String, { nullable: true })
  answerGroupCode: string | null;

  @Field(() => Int)
  isMultiSelect: number;

  @Field(() => Int, { nullable: true })
  timeLimit: number | null;

  @Field(() => String, { nullable: true })
  remark: string | null;

  @Field(() => ScaleWithType)
  scale: ScaleWithType;
}

@ObjectType()
export class GetAllScaleQuestionReturnType extends BaseModel {
  @Field(() => [ScaleQuestionWithScale])
  data: ScaleQuestionWithScale[];

  @Field(() => Int)
  total: number | null;
}
