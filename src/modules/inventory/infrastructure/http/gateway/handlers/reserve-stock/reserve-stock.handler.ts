import { Injectable, Logger } from '@nestjs/common'

import { InventoryModuleApi } from '../../../api'

import { ModuleCommunicationService } from '@shared/infrastructure/communication/module-communication.service'
import { ReserveStockUseCase } from '@modules/inventory/application/use-cases'

@Injectable()
export class InventoryModuleGatewayReserveStockHandler {
	private readonly logger = new Logger(
		InventoryModuleGatewayReserveStockHandler.name,
	)

	constructor(
		private readonly communicationService: ModuleCommunicationService,
		private readonly reserveStockUseCase: ReserveStockUseCase,
		private readonly inventoryModuleApi: InventoryModuleApi,
	) {}

	async handle({
		productId,
		quantity,
	}: {
		productId: string
		quantity: number
	}) {
		try {
			const strategy = this.communicationService.getCommunicationStrategy(
				'order',
				'inventory',
			)

			this.logger.debug(
				`Using ${strategy.type} communication for reserve stock`,
			)

			if (strategy.type === 'local') {
				return await this.reserveStockUseCase.execute({
					productId,
					quantity,
				})
			} else {
				const response = await this.inventoryModuleApi
					.getClient()
					.post('/inventory/stock/reserve', {
						productId,
						quantity,
					})

				return response.data
			}
		} catch (error) {
			this.logger.error(`Failed to reserve stock: ${error.message}`)
			throw new Error(`Failed to reserve stock: ${error.message}`)
		}
	}
}
