import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class CreateScaleQuestionResponse {
  @Field(() => String)
  message?: string;

  @Field(() => Boolean)
  success?: boolean;
}

@ObjectType()
export class UpdateScaleQuestionResponse {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  message?: string;

  @Field(() => Boolean)
  success?: boolean;
}

@ObjectType()
export class deleteScaleQuestionResponse {
  @Field(() => String)
  message?: string;

  @Field(() => Boolean)
  success?: boolean;
}
