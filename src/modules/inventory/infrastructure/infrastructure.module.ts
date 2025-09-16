import { Module } from '@nestjs/common'
import { CommunicationModule } from '../../shared/infrastructure/communication/communication.module'
import { InventoryModuleApi } from './http/api'

@Module({
	imports: [CommunicationModule],
	providers: [InventoryModuleApi],
	exports: [InventoryModuleApi],
})
export class InventoryInfrastructureModule {}
