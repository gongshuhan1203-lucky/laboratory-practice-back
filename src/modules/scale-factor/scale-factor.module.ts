import { Module } from '@nestjs/common';

import { ScaleFactorResolver } from './scale-factor.resolver';
import { ScaleFactorService } from './scale-factor.service';

@Module({
  imports: [],
  providers: [ScaleFactorResolver, ScaleFactorService],
})
export class ScaleFactorModule {}
