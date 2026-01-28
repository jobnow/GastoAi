# GastoAI Backend

Backend SaaS de controle financeiro com IA para scan de notas/comprovantes, construído com NestJS seguindo Clean Architecture + DDD.

## 🏗️ Arquitetura

O projeto segue **Clean Architecture** com separação em camadas:

- **Domain**: Entidades, value objects, regras de negócio, interfaces de repositório
- **Application**: Use cases (commands/queries), DTOs, serviços de domínio
- **Infrastructure**: Prisma repos, BullMQ processors, storage client, logger, config
- **Interfaces**: Controllers REST, guards, pipes, DTO validation

## 📦 Stack Tecnológica

- **Framework**: NestJS + TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **Cache/Queue**: Redis + BullMQ
- **Storage**: S3/R2 (presigned URLs)
- **Documentação**: Swagger/OpenAPI
- **Validação**: class-validator + class-transformer
- **Testes**: Jest (unit + integration + e2e)
- **Code Quality**: ESLint + Prettier + Husky + lint-staged

## 🚀 Início Rápido

### Pré-requisitos

- Node.js 20+
- Docker e Docker Compose
- PostgreSQL 16+ (ou via Docker)
- Redis 7+ (ou via Docker)

### Instalação

1. Clone o repositório:
```bash
git clone <repo-url>
cd GastoAI
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
# Edite o .env com suas configurações
```

4. Inicie os serviços com Docker Compose:
```bash
docker-compose up -d postgres redis
```

5. Execute as migrations e seed:
```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

6. Inicie o servidor:
```bash
npm run start:dev
```

A API estará disponível em `http://localhost:3000/api/v1` e a documentação Swagger em `http://localhost:3000/api/docs`.

## 📚 Módulos

### 1. Auth
- Registro e login com JWT
- Refresh token
- Hash de senha com bcrypt
- Rate limiting

### 2. Users
- Perfil do usuário autenticado

### 3. Categories
- CRUD de categorias
- Categorias globais (seed) e por usuário
- Hierarquia (subcategorias)

### 4. Transactions
- CRUD completo
- Filtros avançados (tipo, categoria, data)
- Paginação
- Agregações mensais

### 5. RecurringRules
- Regras de recorrência (diária, semanal, mensal, anual)
- Geração idempotente de transações via job

### 6. Attachments
- Upload via presigned URLs (S3/R2)
- Deduplicação por hash
- Gerenciamento de anexos

### 7. IngestionJobs
- Processamento assíncrono de uploads
- Extração de dados via IA (mock no MVP)
- Status: PENDING, PROCESSING, NEEDS_REVIEW, AUTO_APPROVED, CONFIRMED, ERROR

### 8. RulesEngine
- Regras de categorização automática
- Match types: CONTAINS, REGEX, EXACT
- Aprendizado com correções do usuário

### 9. Reports
- Relatório mensal (receitas, despesas, saldo)
- Comparação entre meses
- Top estabelecimentos por gasto

## 🔄 Fluxo Principal (Foto → Gasto)

1. **Front solicita presigned URL**: `POST /attachments/presign`
2. **Upload no S3/R2**: Front faz upload direto
3. **Cria job**: `POST /ingestion-jobs { attachmentId }`
4. **Worker processa**: BullMQ extrai texto/metadados, chama IA (mock), retorna JSON estruturado
5. **Aplica RulesEngine**: Categoriza automaticamente
6. **Salva sugestão**: Status `NEEDS_REVIEW` ou `AUTO_APPROVED` baseado na confiança
7. **Front consulta Inbox**: `GET /ingestion-jobs?status=NEEDS_REVIEW`
8. **Confirma**: `POST /transactions/from-ingestion/:id` → cria Transaction final

## 🧪 Testes

```bash
# Unit tests
npm run test

# Watch mode
npm run test:watch

# Coverage
npm run test:cov

# E2E tests
npm run test:e2e
```

## 📝 Scripts Disponíveis

- `npm run build` - Build do projeto
- `npm run start:dev` - Inicia em modo desenvolvimento
- `npm run start:prod` - Inicia em produção
- `npm run lint` - Executa ESLint
- `npm run format` - Formata código com Prettier
- `npm run prisma:generate` - Gera Prisma Client
- `npm run prisma:migrate` - Executa migrations
- `npm run prisma:seed` - Popula banco com dados iniciais
- `npm run prisma:studio` - Abre Prisma Studio

## 🔒 Segurança

- Helmet para headers de segurança
- CORS configurável
- Rate limiting global
- Bcrypt para hash de senhas
- JWT com refresh token rotation
- Validação de entrada com class-validator
- Sanitização automática de DTOs

## 📊 Observabilidade

- Logger estruturado (Pino)
- Request ID (correlation ID) em todas as requisições
- Exception filter global com logging
- Transform interceptor para respostas padronizadas

## 🐳 Docker

```bash
# Iniciar todos os serviços
docker-compose up -d

# Ver logs
docker-compose logs -f app

# Parar serviços
docker-compose down
```

## 📖 Documentação da API

Acesse `http://localhost:3000/api/docs` para ver a documentação Swagger completa com todos os endpoints, schemas e exemplos.

## 🔧 Configuração

Todas as configurações estão no arquivo `.env`. Veja `.env.example` para referência.

### Variáveis Importantes

- `DATABASE_URL` - URL de conexão PostgreSQL
- `REDIS_HOST` / `REDIS_PORT` - Configuração Redis
- `JWT_SECRET` / `JWT_REFRESH_SECRET` - Secrets para tokens
- `STORAGE_*` - Configurações S3/R2
- `AI_CONFIDENCE_THRESHOLD` - Threshold para auto-aprovação (padrão: 0.85)

## 🚧 Próximos Passos

- [ ] Integração com serviço de IA real (substituir MockAiExtractorService)
- [ ] Job para gerar transações recorrentes automaticamente
- [ ] Webhooks para notificações
- [ ] Exportação de relatórios (PDF, CSV)
- [ ] Suporte a múltiplas moedas
- [ ] Dashboard de métricas em tempo real

## 📄 Licença

UNLICENSED
