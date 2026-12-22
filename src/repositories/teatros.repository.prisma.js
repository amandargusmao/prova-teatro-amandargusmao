import { prisma } from '../config/database.js';

export class TeatrosRepositoryPrisma {
  async listarTodos() {
    return prisma.teatro.findMany({ orderBy: { id: 'asc' } });
  }

  async buscarPorId(id) {
    return prisma.teatro.findUnique({ where: { id } });
  }

  async criar(dados) {
    return prisma.teatro.create({
      data: {
        nome: dados.nome.trim(),
        cidade: dados.cidade.trim(),
      },
    });
  }
}
