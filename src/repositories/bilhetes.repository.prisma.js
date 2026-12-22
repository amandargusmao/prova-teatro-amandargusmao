import { prisma } from '../config/database.js';

export class BilhetesRepositoryPrisma {
  async buscarPorEspectadorEspetaculo(espectadorId, espetaculoId) {
    return prisma.bilhete.findUnique({
      where: { espectadorId_espetaculoId: { espectadorId, espetaculoId } },
    });
  }

  async contarPorEspetaculo(espetaculoId) {
    return prisma.bilhete.count({ where: { espetaculoId } });
  }

  async criar(espectadorId, espetaculoId) {
    return prisma.bilhete.create({
      data: { espectadorId, espetaculoId },
    });
  }

  async listarEspectadoresDoEspetaculo(espetaculoId) {
    const bilhetes = await prisma.bilhete.findMany({
      where: { espetaculoId },
      include: { espectador: true },
      orderBy: { id: 'asc' },
    });
    return bilhetes.map((b) => b.espectador);
  }
}
