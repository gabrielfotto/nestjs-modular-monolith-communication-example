import { Controller, Post } from '@nestjs/common'
import { Body } from '@nestjs/common'

@Controller('inventory')
export class InventoryController {
	constructor(private readonly reserveStockUseCase: any) {}

	@Post('stock/reserve')
	async reserveStock(@Body() body: any) {
		return this.reserveStockUseCase.execute(body)
	}
}
