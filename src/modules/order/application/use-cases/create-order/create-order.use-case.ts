import { Injectable } from '@nestjs/common'
import { InventoryModuleGatewayReserveStockHandler } from '@modules/inventory/infrastructure/http/gateway/handlers/reserve-stock/reserve-stock.handler'

import { CreateOrderInputDTO } from './create-order.dtos'

@Injectable()
export class CreateOrderUseCase {
	constructor(
		// private readonly orderRepository: OrderRepository,
		private readonly inventoryModuleGatewayReserveStockHandler: InventoryModuleGatewayReserveStockHandler,
	) {}

	async execute(inputDTO: CreateOrderInputDTO) {
		try {
			const stockAvailable =
				await this.inventoryModuleGatewayReserveStockHandler.handle({
					productId: inputDTO.productId,
					quantity: inputDTO.quantity,
				})
		} catch (error) {}
	}
}
