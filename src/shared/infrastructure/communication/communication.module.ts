import { Module } from '@nestjs/common'
import { ModuleCommunicationService } from './module-communication.service'

@Module({
	providers: [ModuleCommunicationService],
	exports: [ModuleCommunicationService],
})
export class CommunicationModule {}
