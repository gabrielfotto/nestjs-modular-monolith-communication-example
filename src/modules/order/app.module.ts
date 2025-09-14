import { Module } from '@nestjs/common'

import { InventoryInfrastructureModule } from '../inventory/infrastructure/infrastructure.module'
import { InventoryModuleGatewayReserveStockHandler } from './presentation/gateway/modules/inventory'

@Module({
	imports: [InventoryInfrastructureModule],
	providers: [InventoryModuleGatewayReserveStockHandler],
	exports: [InventoryModuleGatewayReserveStockHandler],
})
export class AppModule {}
