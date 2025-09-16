import { Module } from '@nestjs/common'

import { InventoryController } from './controllers/inventory.controller'

@Module({
	imports: [],
	controllers: [InventoryController],
	providers: [],
})
export class RestModule {}
