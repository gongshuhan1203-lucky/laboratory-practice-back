import { Field, Float, InputType } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
export class CreacteFactorInput {
  @Field()
  uuid: string;

  @Field()
  @IsNotEmpty()
  scaleId: number;

  @Field()
  @IsNotEmpty()
  name: string;

  @Field()
  introduction: string;

  @Field()
  calformula: string;

  @Field()
  tranformula: string;

  @Field(() => Float, { nullable: true })
  average: number | null;

  @Field(() => Float, { nullable: true })
  sd: number | null;

  @Field()
  baseLineScore: number | null;

  @Field()
  remark: string;
}
