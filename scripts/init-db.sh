#!/bin/bash

echo "Aguardando o banco de dados ficar disponível..."

# Aguarda o PostgreSQL ficar disponível
until docker exec guard-postgres pg_isready -U postgres; do
  echo "PostgreSQL não está pronto ainda..."
  sleep 2
done

echo "PostgreSQL está disponível!"

# Executa as migrações do Prisma
echo "Executando migrações do Prisma..."
docker exec guard-backend npx prisma migrate deploy --schema=./prisma/schema.prisma

echo "Inicialização completa!"