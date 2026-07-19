import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class AddUserInput {
  @Field()
  realname: string;

  @Field()
  password: string;

  @Field(() => Boolean)
  isEnable: boolean | null;

  @Field(() => Int)
  gender: number | null;

  @Field(() => Int)
  age: number | null;

  @Field(() => String)
  username: string;
}
