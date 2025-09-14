import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import axios, { AxiosInstance } from 'axios'

@Injectable()
export class InventoryModuleApi {
	private readonly httpClient: AxiosInstance

	constructor(private readonly configService: ConfigService) {
		this.httpClient = axios.create({
			baseURL: this.configService.get(
				'INVENTORY_MODULE_API_URL',
				'http://localhost:3010',
			),
			timeout: 5000,
			headers: {
				'Content-Type': 'application/json',
			},
		})
	}

	getClient(): AxiosInstance {
		return this.httpClient
	}
}
