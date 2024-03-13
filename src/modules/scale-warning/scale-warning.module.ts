import { Module } from '@nestjs/common';

import { ScaleWarningResolver } from './scale-warning.resolver';
import { ScaleWarningService } from './scale-warning.service';

@Module({
  imports: [],
  providers: [ScaleWarningResolver, ScaleWarningService],
})
export class ScaleWarningModule {}
