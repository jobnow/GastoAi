import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const defaultCategories = [
  { name: 'Alimentação', description: 'Restaurantes, supermercados, delivery', icon: '🍽️', color: '#FF6B6B' },
  { name: 'Transporte', description: 'Combustível, transporte público, Uber', icon: '🚗', color: '#4ECDC4' },
  { name: 'Moradia', description: 'Aluguel, condomínio, contas', icon: '🏠', color: '#45B7D1' },
  { name: 'Saúde', description: 'Farmácia, médico, plano de saúde', icon: '🏥', color: '#96CEB4' },
  { name: 'Educação', description: 'Cursos, livros, mensalidades', icon: '📚', color: '#FFEAA7' },
  { name: 'Lazer', description: 'Cinema, shows, viagens', icon: '🎬', color: '#DDA15E' },
  { name: 'Vestuário', description: 'Roupas, calçados, acessórios', icon: '👕', color: '#F7B801' },
  { name: 'Tecnologia', description: 'Eletrônicos, software, assinaturas', icon: '💻', color: '#6C5CE7' },
  { name: 'Serviços', description: 'Contador, advogado, outros serviços', icon: '🔧', color: '#A29BFE' },
  { name: 'Outros', description: 'Gastos diversos', icon: '📦', color: '#95A5A6' },
];

async function main() {
  console.log('🌱 Seeding database...');

  // Criar categorias padrão (sem userId = categorias globais)
  for (const category of defaultCategories) {
    const existing = await prisma.category.findFirst({
      where: {
        name: category.name,
        userId: null,
      },
    });

    if (!existing) {
      await prisma.category.create({
        data: category,
      });
    }
  }

  console.log('✅ Seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
