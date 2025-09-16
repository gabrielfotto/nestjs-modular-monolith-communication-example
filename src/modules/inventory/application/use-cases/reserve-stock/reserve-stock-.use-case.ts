import { Injectable } from '@nestjs/common'

import { InventoryModuleGatewayReserveStockHandler } from '@modules/inventory/infrastructure/http/gateway/handlers/reserve-stock/reserve-stock.handler'
import { ReserveStockUseCaseInputDTO } from './reserve-stock.use-case.dtos'

@Injectable()
export class ReserveStockUseCase {
	constructor(
		private readonly inventoryModuleGatewayReserveStockHandler: InventoryModuleGatewayReserveStockHandler,
	) {}

	async execute(inputDTO: ReserveStockUseCaseInputDTO) {
		// return this.inventoryModuleGatewayReserveStockHandler.handle()
	}
}
