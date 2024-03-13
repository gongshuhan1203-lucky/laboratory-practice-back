import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class FindWarningInput {
  @Field()
  scaleIds?: number[];
  @Field()
  warningResult?: string;
}
