import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class DiagnosticPaginationInput {
  @Field()
  skip: number;
  @Field()
  take: number;
}
