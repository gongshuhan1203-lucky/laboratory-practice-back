import 'reflect-metadata';

import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BaseModel } from 'src/common/models/base.model';

@ObjectType()
export class ScaleWarning extends BaseModel {
  @Field()
  uuid: string;
  @Field()
  scaleId: number;
  @Field()
  warningType: number;
  @Field()
  warningExpression: string;
  @Field()
  warningResult: string;
  @Field()
  warningColor: string;
  @Field()
  isEnable: boolean;
  @Field(() => String, { nullable: true })
  remark: string | null;
  @Field()
  createdAt: Date;
  @Field()
  updatedAt: Date;
}
@ObjectType()
export class GetAllScaleWarning extends BaseModel {
  @Field(() => [ScaleWarning])
  data: ScaleWarning[];

  @Field(() => Int)
  total: number | null;
}
