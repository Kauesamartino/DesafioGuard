#!/bin/bash

echo "🐳 Guard - Build e Deploy com Docker"
echo "=================================="

# Limpar containers e imagens antigas se existirem
echo "🧹 Limpando containers antigos..."
docker-compose down -v 2>/dev/null || true
docker system prune -f 2>/dev/null || true

# Build das imagens
echo "🔨 Buildando imagens Docker..."
docker-compose build --no-cache

# Verificar se as imagens foram criadas com sucesso
if [ $? -ne 0 ]; then
    echo "❌ Erro no build das imagens!"
    exit 1
fi

echo "✅ Imagens buildadas com sucesso!"

# Subir os serviços
echo "🚀 Iniciando serviços..."
docker-compose up -d

# Verificar se os containers subiram
echo "⏳ Verificando status dos containers..."
sleep 10

if docker-compose ps | grep -q "Up"; then
    echo "✅ Containers iniciados com sucesso!"
    echo ""
    echo "📱 Aplicação disponível em:"
    echo "   Frontend: http://localhost:3000"
    echo "   Backend:  http://localhost:3001"
    echo "   Database: localhost:5432"
    echo ""
    echo "📊 Para ver logs:"
    echo "   docker-compose logs -f"
    echo ""
    echo "🛑 Para parar:"
    echo "   docker-compose down"
else
    echo "❌ Erro ao iniciar containers!"
    echo "📋 Logs dos containers:"
    docker-compose logs
    exit 1
fi