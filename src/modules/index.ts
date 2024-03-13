import { AnswerModule } from './answer/answer.module';
import { DepartmentModule } from './department/department.module';
import { MergeFactorQuestionModule } from './merge-factor-quesiton/merge-factor-question.module';
import { MergeUserScaleModule } from './merge-user-scale/merge-user-scale.module';
import { ScaleDiagnosticModule } from './sacle-diagnostic/sacle-diagnostic.module';
import { ScaleModule } from './scale/scale.module';
import { ScaleFactorModule } from './scale-factor/scale-factor.module';
import { ScaleQuestionModule } from './scale-quesiton/scale-question.module';
import { ScaleTypeModule } from './scale-type/scale-type.module';
import { ScaleWarningModule } from './scale-warning/scale-warning.module';
import { UsersModule } from './users/users.module';

/** 框架需要加载的模块，在此处注册后会自动导入 */
const modules = [
  UsersModule,
  ScaleModule,
  AnswerModule,
  ScaleQuestionModule,
  ScaleDiagnosticModule,
  ScaleTypeModule,
  ScaleFactorModule,
  ScaleWarningModule,
  MergeUserScaleModule,
  MergeFactorQuestionModule,
  DepartmentModule,
];

export default modules;
