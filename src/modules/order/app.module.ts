import { Module } from '@nestjs/common'

import { InventoryInfrastructureModule } from '../inventory/infrastructure/infrastructure.module'
import { InventoryModuleGatewayReserveStockHandler } from './application/gateways/modules/inventory'

@Module({
	imports: [InventoryInfrastructureModule],
	providers: [InventoryModuleGatewayReserveStockHandler],
	exports: [InventoryModuleGatewayReserveStockHandler],
})
export class AppModule {}
