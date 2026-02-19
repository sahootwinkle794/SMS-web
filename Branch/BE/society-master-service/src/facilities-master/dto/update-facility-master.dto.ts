import { PartialType } from '@nestjs/swagger';
import { CreateFacilityMasterDto } from './create-facility-master.dto';

export class UpdateFacilityMasterDto extends PartialType(CreateFacilityMasterDto) {

}
