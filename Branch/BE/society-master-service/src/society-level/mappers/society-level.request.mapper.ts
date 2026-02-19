// menu.request.mapper.ts
// export const societyLevelMapperSql = (dto: any) => ({
//   level_code: dto.levelCode,
//   level_name: dto.levelName,
//   description: dto.description,
//   rule_definition: dto.ruleDefinition,
//   display_order: dto.displayOrder,
//   is_active: dto.isActive,
//   created_by: dto.createdBy
// });

import { CreateSocietyLevelDto } from "../dto/create-society-lvl.dto";

export const societyLevelMapperSql = (dto: CreateSocietyLevelDto) => ({
  levelCode: dto.levelCode,
  levelName: dto.levelName,
  description: dto.description,
  ruleDefinition: dto.ruleDefinition,
  displayOrder: dto.displayOrder,
});
