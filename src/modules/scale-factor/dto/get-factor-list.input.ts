import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
export class GetFactorListInput {
  @Field()
  @IsNotEmpty()
  page: number;

  @Field()
  scaleType: number | null;

  @Field()
  scaleName: string;

  @Field()
  factorName: string;
}
