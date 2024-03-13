import 'reflect-metadata';

import { Field, ObjectType } from '@nestjs/graphql';
import { BaseModel } from 'src/common/models/base.model';

@ObjectType()
export class Department extends BaseModel {
  @Field()
  uuid: string;
  @Field()
  name: string;
  @Field()
  institutionCode: string;
  @Field()
  createdAt: Date;
  @Field()
  updatedAt: Date;
}
