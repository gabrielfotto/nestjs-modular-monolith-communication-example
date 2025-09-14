import { Module } from '@nestjs/common'
import { InventoryInfrastructureModule } from './infrastructure/infrastructure.module'

@Module({
	imports: [InventoryInfrastructureModule],
	controllers: [],
	providers: [],
	exports: [InventoryInfrastructureModule],
})
export class AppModule {}
