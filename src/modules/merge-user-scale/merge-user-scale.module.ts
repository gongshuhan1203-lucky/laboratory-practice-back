import { Module } from '@nestjs/common';

import { MergeUserScaleResolver } from './merge-user-scale.resolver';
import { MergeUserScaleService } from './merge-user-scale.service';

@Module({
  imports: [],
  providers: [MergeUserScaleResolver, MergeUserScaleService],
})
export class MergeUserScaleModule {}
