import 'reflect-metadata';

import { ObjectType } from '@nestjs/graphql';
import { BaseModel } from 'src/common/models/base.model';

@ObjectType()
export class MergeFactorQuestion extends BaseModel {}
