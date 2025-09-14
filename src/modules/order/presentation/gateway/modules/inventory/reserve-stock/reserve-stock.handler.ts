import { Injectable } from '@nestjs/common'
import { InventoryModuleApi } from '../../../../../../inventory/infrastructure/http/api'

@Injectable()
export class InventoryModuleGatewayReserveStockHandler {
	constructor(private readonly inventoryModuleApi: InventoryModuleApi) {}

	async handle({
		productId,
		quantity,
	}: {
		productId: string
		quantity: number
	}) {
		try {
			const response = await this.inventoryModuleApi
				.getClient()
				.post('/inventory/reserve-stock', {
					productId,
					quantity,
				})

			return response.data
		} catch (error) {
			throw new Error(`Failed to reserve stock: ${error.message}`)
		}
	}
}
