import { Module } from '@nestjs/common';

import { DepartmentResolver } from './department.resolver';
import { DepartmentService } from './department.service';

@Module({
  imports: [],
  providers: [DepartmentResolver, DepartmentService],
})
export class DepartmentModule {}
