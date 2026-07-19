import { UseGuards } from '@nestjs/common';
import {
  Args,
  Field,
  Mutation,
  ObjectType,
  Query,
  Resolver,
} from '@nestjs/graphql';
import { PrismaService } from 'nestjs-prisma';
import { GqlAuthGuard } from 'src/auth/gql-auth.guard';
import { UserEntity } from 'src/common/decorators/user.decorator';

import { AddUserInput } from './dto/add-user.input';
import { ChangePasswordInput } from './dto/change-password.input';
import { ChangeUserInput } from './dto/change-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { User } from './models/user.model';
import { UsersService } from './users.service';

@ObjectType()
class SearchRes {
  @Field(() => [User])
  users: User[];
  @Field(() => Number)
  total: number;
}
@Resolver(() => User)
// @UseGuards(GqlAuthGuard)
export class UsersResolver {
  constructor(
    private usersService: UsersService,
    private prisma: PrismaService
  ) {}

  @Query(() => User)
  async me(@UserEntity() user: User): Promise<User> {
    return user;
  }

  // 编辑用户
  @UseGuards(GqlAuthGuard)
  @Mutation(() => User)
  async updateUser(
    @UserEntity() user: User,
    @Args('data') newUserData: UpdateUserInput
  ): Promise<User> {
    return this.usersService.updateUser(user.id, newUserData);
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => User)
  async changePassword(
    @UserEntity() user: User,
    @Args('data') changePassword: ChangePasswordInput
  ): Promise<User> {
    return this.usersService.changePassword(
      user.id,
      user.password,
      changePassword
    );
  }
  // 增加用户
  @Mutation(() => User)
  async addUser(@Args('data') newUserData: AddUserInput): Promise<User> {
    return this.usersService.addUser(newUserData);
  }
  // 删除
  @Mutation(() => Boolean)
  async deleteUser(@Args('username') username: string): Promise<boolean> {
    await this.usersService.deleteUser(username);
    return true;
  }
  // 编辑用户
  @Mutation(() => User)
  async changeUser(
    @Args('changeUserInput') changeUserInput: ChangeUserInput
  ): Promise<User> {
    return await this.usersService.changeUser(changeUserInput);
  }
  // 模糊匹配
  @Query(() => SearchRes)
  async searchUsers(
    @Args('page') page: number,
    @Args('pageSize') pageSize: number,
    @Args('username', { nullable: true }) username?: string,
    @Args('realname', { nullable: true }) realname?: string,
    @Args('age', { nullable: true }) age?: number,
    @Args('gender', { nullable: true }) gender?: number
  ): Promise<{ users: User[]; total: number }> {
    return await this.usersService.searchUser(
      page,
      pageSize,
      username,
      realname,
      age,
      gender
    );
  }
  // 展示表用户信息
  @Query(() => [User])
  async getAllUserInfo(): Promise<User[]> {
    return await this.usersService.getAllUserInfo();
  }
}
