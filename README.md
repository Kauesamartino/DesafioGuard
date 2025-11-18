# 🛡️ Guard - Gerenciador de Contatos

Sistema completo para gerenciamento de contatos com autenticação JWT, desenvolvido com Next.js e NestJS.

## 🚀 Tecnologias

### Frontend
- **Next.js 16.0.3** - Framework React com React Compiler
- **React 19.2.0** - Biblioteca para interfaces de usuário
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utilitário
- **Zustand** - Gerenciamento de estado
- **Material-UI Icons** - Ícones
- **Lucide React** - Ícones adicionais

### Backend
- **NestJS 11.0.1** - Framework Node.js
- **Prisma ORM 6.19.0** - ORM para banco de dados
- **PostgreSQL 15** - Banco de dados
- **JWT** - Autenticação
- **Argon2** - Hash de senhas
- **Swagger** - Documentação da API
- **Jest** - Testes unitários (76 testes, 61.9% cobertura)

### DevOps
- **Docker & Docker Compose** - Containerização
- **Multi-stage builds** - Otimização de imagens
- **Health checks** - Monitoramento de saúde dos serviços

## 📋 Pré-requisitos

- **Docker** e **Docker Compose** instalados (para o banco de dados)
- **Node.js 20+** 
- **npm** ou **yarn**

## 🐳 Iniciando o Banco de Dados

Primeiro, inicie o PostgreSQL com Docker Compose:

```bash
# No diretório raiz (DesafioGuard)
docker compose up -d

# Verificar se o banco está rodando
docker compose ps
```

O banco estará disponível em `localhost:5432` com as credenciais:
- **Database**: guard
- **User**: postgres  
- **Host**: localhost
- **Port**: 5432

## 💻 Execução da Aplicação

### Backend

```bash
cd guard-backend

# Instalar dependências
npm install

# Executar migrações do banco (certifique-se de que o PostgreSQL está rodando)
npx prisma migrate dev

# Gerar cliente Prisma
npx prisma generate

# Executar em modo desenvolvimento
npm run start:dev
```

O backend estará disponível em `http://localhost:3001`

**Endpoints importantes:**
- API: http://localhost:3001/api/guard
- Swagger: http://localhost:3001/docs

### Frontend

```bash
cd guard-fronted

# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev
```

O frontend estará disponível em `http://localhost:3000`

## 🚀 Executando Tudo

Para rodar a aplicação completa:

1. **Terminal 1** - Banco de dados:
```bash
# No diretório raiz
docker compose up -d
```

2. **Terminal 2** - Backend:
```bash
cd guard-backend
npm install
npx prisma migrate dev
npm run start:dev
```

3. **Terminal 3** - Frontend:
```bash
cd guard-fronted  
npm install
npm run dev
```

Acesse: http://localhost:3000

## 🔧 Comandos Úteis

### Docker (Banco de Dados)
```bash
# Ver status do banco
docker compose ps

# Ver logs do banco
docker compose logs -f

# Parar o banco
docker compose down

# Reiniciar o banco
docker compose restart

# Limpar dados do banco (ATENÇÃO: apaga todos os dados)
docker compose down -v
docker compose up -d
```

### Desenvolvimento
```bash
# Executar testes do backend
cd guard-backend
npm run test

# Executar testes com cobertura
npm run test:cov

# Build do frontend para produção
cd guard-fronted
npm run build
npm run start
```

## 📊 Testes

O projeto possui 76 testes unitários com 61.9% de cobertura:

```bash
cd guard-backend

# Executar todos os testes
npm run test

# Executar com relatório de cobertura
npm run test:cov

# Executar em modo watch (desenvolvimento)
npm run test:watch

# Executar testes e2e
npm run test:e2e
```

## 🗄️ Banco de Dados

### Estrutura Principal

- **Users**: Usuários do sistema (autenticação)
- **Contacts**: Contatos gerenciados pelos usuários

### Migrações

```bash
# Criar nova migração
npx prisma migrate dev --name nome_da_migracao

# Reset do banco (desenvolvimento)
npx prisma migrate reset

# Status das migrações
npx prisma migrate status

# Visualizar dados (Prisma Studio)
npx prisma studio
```

## 🔐 Funcionalidades

### Autenticação
- ✅ Registro de usuários
- ✅ Login com JWT
- ✅ Hash de senhas com Argon2
- ✅ Proteção de rotas

### Gerenciamento de Contatos
- ✅ Listar contatos
- ✅ Adicionar novos contatos
- ✅ Editar contatos existentes
- ✅ Excluir contatos
- ✅ Busca por nome, email ou telefone
- ✅ Filtro alfabético
- ✅ Visualização protegida de dados

### Interface
- ✅ Design responsivo (mobile-first com breakpoint md)
- ✅ Tema escuro
- ✅ Componentes reutilizáveis
- ✅ Modais para interações
- ✅ Validação de formulários em tempo real

## 🎨 Design System

### Cores Principais
- **Verde Accent**: `#C4F120`
- **Fundo Principal**: `#111111`
- **Fundo Secundário**: `#1B1B1B`
- **Bordas**: `#303030`
- **Texto**: `#E2E2E2`

## 🚢 Deploy em Produção

### Variáveis de Ambiente

O backend está configurado para funcionar automaticamente com o PostgreSQL do Docker Compose.

**Configuração padrão do banco:**
- **URL**: `postgresql://postgres@localhost:5432/guard`
- **Host**: localhost
- **Port**: 5432
- **Database**: guard
- **User**: postgres (sem senha)

### Build para Produção

```bash
# Backend
cd guard-backend
npm run build
npm run start:prod

# Frontend  
cd guard-fronted
npm run build
npm run start
```

## 📝 API Endpoints

### Autenticação
- `POST /api/guard/users` - Registro
- `POST /api/guard/users/login` - Login

### Contatos
- `GET /api/guard/contacts` - Listar contatos
- `POST /api/guard/contacts` - Criar contato
- `PUT /api/guard/contacts/:email` - Atualizar contato
- `DELETE /api/guard/contacts/:email` - Deletar contato
- `GET /api/guard/contacts/:id` - Buscar por ID

Documentação completa disponível em: http://localhost:3001/docs

## 🐛 Troubleshooting

### Banco de dados não conecta
```bash
# Verificar se o PostgreSQL está rodando
docker compose ps

# Verificar logs do banco
docker compose logs db

# Reiniciar o banco
docker compose restart
```

### Erro "relation does not exist"
```bash
# Executar migrações
cd guard-backend
npx prisma migrate dev

# Se ainda não funcionar, resetar o banco
npx prisma migrate reset
```

### Backend não inicia
```bash
# Verificar se o banco está rodando primeiro
docker compose ps

# Regenerar o cliente Prisma
cd guard-backend
npx prisma generate

# Verificar se as dependências estão instaladas
npm install
```

### Frontend não encontra a API
```bash
# Verificar se o backend está rodando em localhost:3001
curl http://localhost:3001/api/guard

# Se necessário, verificar configuração da API no frontend
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

**Desenvolvido usando Next.js e NestJS**
