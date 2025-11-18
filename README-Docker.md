# Guard - Sistema de Gerenciamento de Contatos

Sistema completo com frontend Next.js, backend NestJS e banco PostgreSQL usando Docker.

## 🚀 Como executar

### Pré-requisitos
- Docker
- Docker Compose

### Deploy Rápido

```bash
# Comando único para buildar e executar tudo
./deploy.sh
```

### Comandos Manuais

```bash
# Subir todos os serviços em modo desenvolvimento
docker-compose up -d

# Rebuild completo (se houver problemas)
docker-compose build --no-cache
docker-compose up -d

# Subir apenas o banco de dados
docker-compose up db -d

# Subir apenas o backend
docker-compose up backend -d

# Subir apenas o frontend
docker-compose up frontend -d
```

### Inicialização Automática

O backend agora inicializa automaticamente:
- ✅ Aguarda PostgreSQL ficar disponível
- ✅ Regenera cliente Prisma com env correto
- ✅ Executa migrações automaticamente
- ✅ Inicia aplicação

### Comandos úteis

```bash
# Ver logs dos serviços
docker-compose logs -f

# Ver logs de um serviço específico
docker-compose logs -f backend
docker-compose logs -f frontend

# Parar todos os serviços
docker-compose down

# Parar e remover volumes (CUIDADO: apaga dados do banco)
docker-compose down -v

# Rebuild das imagens
docker-compose build

# Rebuild específico
docker-compose build backend
docker-compose build frontend
```

## 📦 Serviços

### Frontend (Next.js)
- **URL**: http://localhost:3000
- **Container**: guard-frontend
- **Pasta**: ./guard-fronted

### Backend (NestJS)
- **URL**: http://localhost:3001
- **Container**: guard-backend  
- **Pasta**: ./guard-backend
- **Debug**: porta 9229 disponível

### Banco de Dados (PostgreSQL)
- **Host**: localhost:5432
- **Container**: guard-postgres
- **Database**: guard
- **User**: postgres
- **Password**: postgres

## 🛠️ Desenvolvimento

### Modo desenvolvimento
Os containers estão configurados com hot-reload:
- **Frontend**: Mudanças em `./guard-fronted` são refletidas automaticamente
- **Backend**: Mudanças em `./guard-backend` são refletidas automaticamente

### Acessar containers
```bash
# Acessar container do backend
docker exec -it guard-backend sh

# Acessar container do frontend
docker exec -it guard-frontend sh

# Acessar container do banco
docker exec -it guard-postgres psql -U postgres -d guard
```

### Prisma Commands
```bash
# Gerar cliente Prisma
docker exec guard-backend npx prisma generate --schema=./prisma/schema.prisma

# Ver dados no Prisma Studio
docker exec -it guard-backend npx prisma studio --schema=./prisma/schema.prisma
```

## 🌐 Redes

- **front-tier**: Comunicação frontend ↔ backend
- **back-tier**: Comunicação backend ↔ banco de dados

## 📁 Estrutura dos Dockerfiles

### Multi-stage builds
Ambos os Dockerfiles possuem estágios:
- **dev**: Para desenvolvimento com hot-reload
- **prod**: Para produção otimizada

Para usar em produção:
```bash
docker-compose -f docker-compose.prod.yml up -d
```