import 'reflect-metadata';

import { Field, Float, ID, Int, ObjectType } from '@nestjs/graphql';
import { BaseModel } from 'src/common/models/base.model';
// import { Scale } from 'src/modules/scale/models/scale.model';

@ObjectType()
export class ScaleFactor extends BaseModel {
  @Field(() => ID)
  id: number;

  @Field(() => String)
  uuid: string;

  @Field(() => String)
  name: string;

  @Field(() => Int)
  scaleId: number;

  @Field(() => String, { nullable: true })
  introduction: string | null;

  @Field(() => String, { nullable: true })
  calformula: string | null;

  @Field(() => String, { nullable: true })
  tranformula: string | null;

  @Field(() => Float, { nullable: true })
  average: number | null;

  @Field(() => Float, { nullable: true })
  sd: number | null;

  @Field(() => Int, { nullable: true })
  baseLineScore: number | null;

  @Field(() => String, { nullable: true })
  remark: string | null;
}
