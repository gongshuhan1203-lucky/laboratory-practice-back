import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
export class CreateWarningInput {
  @Field()
  @IsNotEmpty()
  scaleId: number;
  @Field()
  @IsNotEmpty()
  warningType: number;
  @Field()
  @IsNotEmpty()
  warningExpression: string;
  @Field()
  @IsNotEmpty()
  warningResult: string;
  @Field()
  @IsNotEmpty()
  warningColor: string;
  @Field()
  @IsNotEmpty()
  isEnable: boolean;
  @Field(() => String, { nullable: true })
  remark: string | null;
}
