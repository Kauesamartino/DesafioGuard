#!/bin/sh

echo "🚀 Iniciando backend Guard..."

# Aguardar o banco de dados ficar disponível
echo "⏳ Aguardando PostgreSQL..."
while ! nc -z db 5432; do
  echo "⏳ PostgreSQL não está pronto ainda..."
  sleep 2
done

echo "✅ PostgreSQL está disponível!"

# Regenerar cliente Prisma com variáveis corretas
echo "🔄 Regenerando cliente Prisma..."
npx prisma generate --schema=./prisma/schema.prisma

# Executar migrações
echo "🗄️  Executando migrações..."
npx prisma migrate deploy --schema=./prisma/schema.prisma

echo "🎉 Inicialização completa! Iniciando aplicação..."

# Iniciar a aplicação
exec "$@"