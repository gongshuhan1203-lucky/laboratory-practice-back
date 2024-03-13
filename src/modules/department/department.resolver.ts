// import { UseGuards } from '@nestjs/common';
import { Query, Resolver } from '@nestjs/graphql';
import { PrismaService } from 'nestjs-prisma';

// import { GqlAuthGuard } from 'src/auth/gql-auth.guard';
import { DepartmentService } from './department.service';
import { Department } from './models/department.model';

@Resolver(() => Department)
// @UseGuards(GqlAuthGuard)
export class DepartmentResolver {
  constructor(
    private departmentService: DepartmentService,
    private prisma: PrismaService
  ) {}
  // 查找所有部门列表
  @Query(() => [Department])
  async departments(): Promise<Department[]> {
    return this.departmentService.findDepartments();
  }
}
