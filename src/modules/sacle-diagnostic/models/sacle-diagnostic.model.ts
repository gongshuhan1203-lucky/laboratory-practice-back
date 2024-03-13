import 'reflect-metadata';

import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BaseModel } from 'src/common/models/base.model';

@ObjectType()
export class ScaleDiagnostic extends BaseModel {
  @Field()
  uuid: string;
  @Field()
  scaleId: number;
  @Field(() => String, { nullable: true })
  condition: string | null;
  @Field(() => String, { nullable: true })
  proposal: string | null;
  @Field(() => String, { nullable: true })
  diagnosticInfo: string | null;
  @Field()
  isEnable: boolean;
  @Field(() => String, { nullable: true })
  severity: string | null;
  @Field(() => String, { nullable: true })
  remark: string | null;
  @Field()
  createdAt: Date;
  @Field()
  updatedAt: Date;
}
@ObjectType()
export class GetAllScaleDiagnostic extends BaseModel {
  @Field(() => [ScaleDiagnostic])
  data: ScaleDiagnostic[];

  @Field(() => Int)
  total: number | null;
}
