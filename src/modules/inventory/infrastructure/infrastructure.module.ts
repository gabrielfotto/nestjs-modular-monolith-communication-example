import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { InventoryModuleApi } from './http/api'

@Module({
	imports: [ConfigModule],
	providers: [InventoryModuleApi],
	exports: [InventoryModuleApi],
})
export class InventoryInfrastructureModule {}
