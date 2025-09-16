export interface IModuleCommunicationConfig {
	modules: {
		[moduleName: string]: {
			isLocal: boolean
			dependencies: {
				[depModule: string]: {
					type: 'local' | 'http'
					config?: {
						baseUrl: string
						timeout: number
					}
				}
			}
		}
	}
}

export const MODULE_COMMUNICATION_CONFIG: IModuleCommunicationConfig = {
	modules: {
		order: {
			isLocal: true,
			dependencies: {
				inventory: { type: 'local' },
				payment: {
					type: 'http',
					config: { baseUrl: 'http://localhost:3000', timeout: 5000 },
				},
			},
		},
		inventory: {
			isLocal: true,
			dependencies: {},
		},
		payment: {
			isLocal: true,
			dependencies: {},
		},
	},
}
