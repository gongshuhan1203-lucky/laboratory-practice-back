import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class FindDiagnosticInput {
  @Field()
  scaleIds?: number[];
  @Field()
  diagnosticInfo?: string;
}
