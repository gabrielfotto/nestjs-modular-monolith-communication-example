export interface IModuleInfo {
	name: string
	port?: number
	url?: string
	isLocal: boolean
	lastSeen?: Date
}

export interface ICommunicationStrategy {
	type: 'local' | 'http'
	config?: {
		baseUrl: string
		timeout: number
	}
}

export interface IModuleDependency {
	module: string
	dependsOn: string[]
	communicationType: 'local' | 'http'
	httpConfig?: {
		[moduleName: string]: {
			baseUrl: string
			timeout: number
		}
	}
}
