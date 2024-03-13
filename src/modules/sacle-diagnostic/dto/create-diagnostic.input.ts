import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
export class CreateDiagnosticInput {
  @Field()
  @IsNotEmpty()
  scaleId: number;
  @Field(() => String, { nullable: true })
  condition: string | null;
  @Field(() => String, { nullable: true })
  proposal: string | null;
  @Field(() => String, { nullable: true })
  diagnosticInfo: string | null;
  @Field(() => String, { nullable: true })
  severity: string | null;
  @Field()
  @IsNotEmpty()
  isEnable: boolean;
  @Field(() => String, { nullable: true })
  remark: string | null;
}
