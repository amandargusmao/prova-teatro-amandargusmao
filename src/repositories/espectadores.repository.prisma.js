import { prisma } from '../config/database.js';

export class EspectadoresRepositoryPrisma {
  async buscarPorId(id) {
    return prisma.espectador.findUnique({ where: { id } });
  }

  async buscarPorEmail(email) {
    return prisma.espectador.findUnique({
      where: { email: email.trim().toLowerCase() },
    });
  }

  async criar(dados) {
    return prisma.espectador.create({
      data: {
        nome: dados.nome.trim(),
        email: dados.email.trim().toLowerCase(),
      },
    });
  }
}
