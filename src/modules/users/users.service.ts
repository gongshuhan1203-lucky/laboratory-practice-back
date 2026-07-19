import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { PrismaService } from 'nestjs-prisma';
import { PasswordService } from 'src/auth/password.service';
import { v4 as uuidv4 } from 'uuid';

import type { AddUserInput } from './dto/add-user.input';
import type { ChangePasswordInput } from './dto/change-password.input';
import type { ChangeUserInput } from './dto/change-user.input';
// import { SearchUserInput } from './dto/search-user.input';
import type { UpdateUserInput } from './dto/update-user.input';
import type { User } from './models/user.model';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private passwordService: PasswordService
  ) {}

  updateUser(
    userId: number,
    newUserData: UpdateUserInput
  ): Prisma.Prisma__UserClient<User, never> {
    return this.prisma.user.update({
      data: newUserData,
      where: {
        id: userId,
      },
    });
  }

  async changePassword(
    userId: number,
    userPassword: string,
    changePassword: ChangePasswordInput
  ): Promise<User> {
    const passwordValid = await this.passwordService.validatePassword(
      changePassword.oldPassword,
      userPassword
    );

    if (!passwordValid) {
      throw new BadRequestException('Invalid password');
    }

    const hashedPassword = await this.passwordService.hashPassword(
      changePassword.newPassword
    );

    return this.prisma.user.update({
      data: {
        password: hashedPassword,
      },
      where: { id: userId },
    });
  }
  // 增加用户
  async addUser(newUserData: AddUserInput): Promise<User> {
    return this.prisma.user.create({
      data: {
        uuid: uuidv4(),
        ...newUserData,
        role: 'USER',
      },
    });
  }
  // 删除用户
  async deleteUser(username: string): Promise<boolean> {
    await this.prisma.user.delete({ where: { username } });
    return true;
  }
  // 模糊匹配
  async searchUser(
    page: number,
    pageSize: number,
    username?: string,
    realname?: string,
    age?: number,
    gender?: number
  ): Promise<{ users: User[]; total: number }> {
    const skip = (page - 1) * pageSize;
    // 分页展示用户
    const users = await this.prisma.user.findMany({
      where: {
        username: username ? { contains: username } : undefined,
        realname: realname ? { contains: realname } : undefined,
        age: age !== undefined ? age : undefined,
        gender: gender !== undefined ? gender : undefined,
      },
      skip,
      take: pageSize,
    });
    // 用户总数量
    const total = await this.prisma.user.count({
      where: {
        username: username ? { contains: username } : undefined,
        realname: realname ? { contains: realname } : undefined,
        age: age !== undefined ? age : undefined,
        gender: gender !== undefined ? gender : undefined,
      },
    });
    return {
      users,
      total,
    };
  }
  // 通过username找用户
  async getUserByUsername(username: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { username } });
  }
  // 更新用户
  async changeUser(changeUserInput: ChangeUserInput): Promise<User> {
    const oldUser = await this.getUserByUsername(changeUserInput.username);
    if (!oldUser) {
      throw new NotFoundException(`${changeUserInput.username}用户不存在`);
    }
    return this.prisma.user.update({
      where: {
        username: changeUserInput.username,
      },
      data: {
        realname: changeUserInput.realname,
        gender: changeUserInput.gender,
        age: changeUserInput.age,
        isEnable: changeUserInput.isEnable,
      },
    });
  }
  // 展示用户信息
  async getAllUserInfo(): Promise<User[]> {
    return this.prisma.user.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }
}
