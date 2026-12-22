import { prisma } from '../config/database.js';

export class EspetaculosRepositoryPrisma {
  async listarTodos() {
    return prisma.espetaculo.findMany({
      include: { teatro: true },
      orderBy: { id: 'asc' },
    });
  }

  async buscarPorId(id) {
    return prisma.espetaculo.findUnique({
      where: { id },
      include: { teatro: true },
    });
  }

  async criar(dados) {
    return prisma.espetaculo.create({
      data: dados,
      include: { teatro: true },
    });
  }
}
