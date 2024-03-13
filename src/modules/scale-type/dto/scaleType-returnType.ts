import { Field, ObjectType } from '@nestjs/graphql';
import { Scale } from 'src/modules/scale/models/scale.model';

import { ScaleType } from '../models/scale-type.models';

@ObjectType()
export class ScaleTypeReturnType {
  @Field(() => [ScaleType])
  data: ScaleType[];
}

@ObjectType()
export class ScaleReturnType {
  @Field(() => [Scale])
  data: Scale[];
}
