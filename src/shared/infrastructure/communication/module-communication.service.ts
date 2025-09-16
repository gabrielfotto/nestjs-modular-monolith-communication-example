import { Injectable, Logger } from '@nestjs/common'

import { MODULE_COMMUNICATION_CONFIG } from '../../../module-communication.config'
import { ICommunicationStrategy } from './types'

@Injectable()
export class ModuleCommunicationService {
	private readonly logger = new Logger(ModuleCommunicationService.name)

	getCommunicationStrategy(
		fromModule: string,
		toModule: string,
	): ICommunicationStrategy {
		this.logger.debug(
			`Getting communication strategy from ${fromModule} to ${toModule}`,
		)

		const config = this.getExplicitConfig(fromModule, toModule)
		if (config) {
			this.logger.debug(
				`Using config for ${fromModule} -> ${toModule}: ${config.type}`,
			)

			return config
		}

		// Fallback para comunicação local se não configurado
		this.logger.warn(
			`No config found for ${fromModule} -> ${toModule}, using local communication`,
		)

		return { type: 'local' }
	}

	private getExplicitConfig(
		from: string,
		to: string,
	): ICommunicationStrategy | null {
		const config = MODULE_COMMUNICATION_CONFIG
		const moduleConfig = config.modules[from]
		if (!moduleConfig) {
			return null
		}

		const dependencyConfig = moduleConfig.dependencies[to]
		if (!dependencyConfig) {
			return null
		}

		return {
			type: dependencyConfig.type,
			config: dependencyConfig.config,
		}
	}

	getModuleDependencies(moduleName: string): string[] {
		const config = MODULE_COMMUNICATION_CONFIG
		const moduleConfig = config.modules[moduleName]
		return moduleConfig ? Object.keys(moduleConfig.dependencies) : []
	}

	isCommunicationLocal(fromModule: string, toModule: string): boolean {
		const strategy = this.getExplicitConfig(fromModule, toModule)
		return strategy?.type === 'local' || strategy === null
	}
}
