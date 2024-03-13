import { Module } from '@nestjs/common';

import { ScaleDiagnosticResolver } from './sacle-diagnostic.resolver';
import { ScaleDiagnosticService } from './sacle-diagnostic.service';

@Module({
  imports: [],
  providers: [ScaleDiagnosticResolver, ScaleDiagnosticService],
})
export class ScaleDiagnosticModule {}
