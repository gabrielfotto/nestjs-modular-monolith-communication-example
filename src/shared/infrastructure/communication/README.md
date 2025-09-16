# Sistema de Comunicação entre Módulos

Este sistema permite que os módulos se comuniquem de forma flexível, suportando tanto comunicação local (mesmo container) quanto HTTP (containers separados).

## Como Funciona

### 1. Configuração

A configuração é definida em `src/module-communication.config.ts`:

```typescript
export const MODULE_COMMUNICATION_CONFIG: ModuleCommunicationConfig = {
	modules: {
		order: {
			isLocal: true,
			dependencies: {
				inventory: { type: 'local' },
				payment: {
					type: 'http',
					config: { baseUrl: 'http://payment:3002', timeout: 5000 },
				},
			},
		},
		inventory: {
			isLocal: true,
			dependencies: {},
		},
	},
}
```

### 2. Estratégias de Comunicação

#### Comunicação Local

- Módulos no mesmo container
- Chamada direta ao use case
- Mais rápida e eficiente

#### Comunicação HTTP

- Módulos em containers separados
- Chamada via API HTTP
- Timeout configurável por dependência

### 3. Configuração Simples

O sistema usa apenas a configuração do arquivo `module-communication.config.ts`:

- **Sem descoberta automática** - Configuração explícita
- **Fallback para local** - Se não configurado, usa comunicação local
- **Timeout personalizado** - Cada dependência pode ter seu próprio timeout

## Uso nos Handlers

```typescript
@Injectable()
export class ReserveStockHandler {
	constructor(
		private readonly communicationService: ModuleCommunicationService,
		private readonly reserveStockUseCase: ReserveStockUseCase,
		private readonly inventoryApi: InventoryModuleApi,
	) {}

	async handle({ productId, quantity }) {
		const strategy = await this.communicationService.getCommunicationStrategy(
			'order',
			'inventory',
		)

		if (strategy.type === 'local') {
			// Chamada direta
			return await this.reserveStockUseCase.execute({ productId, quantity })
		} else {
			// Chamada HTTP
			const response = await this.inventoryApi
				.getClient()
				.post('/inventory/stock/reserve', { productId, quantity })
			return response.data
		}
	}
}
```

## Cenários de Deploy

### Monolito

Todos os módulos no mesmo container - comunicação local.

### Microserviços Parciais

Alguns módulos separados - mistura de local e HTTP.

### Microserviços Completos

Todos os módulos separados - comunicação HTTP.

## Vantagens

- ✅ **Flexibilidade**: Suporta qualquer cenário de deploy
- ✅ **Configuração simples**: Arquivo de configuração centralizado
- ✅ **Descoberta automática**: Funciona sem configuração explícita
- ✅ **Fallback inteligente**: Tenta local se HTTP falhar
- ✅ **Logs detalhados**: Facilita debugging
- ✅ **Testável**: Fácil de mockar para testes
