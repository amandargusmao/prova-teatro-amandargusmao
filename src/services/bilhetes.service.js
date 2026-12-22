import { AppError } from '../utils/appError.js';

export class BilhetesService {
  constructor(bilhetesRepository, espectadoresRepository, espetaculosRepository) {
    this.bilhetesRepository = bilhetesRepository;
    this.espectadoresRepository = espectadoresRepository;
    this.espetaculosRepository = espetaculosRepository;
  }

  async emitir({ espectadorId, espetaculoId }) {
    const espId = Number(espectadorId);
    const espetId = Number(espetaculoId);

    const espectador = await this.espectadoresRepository.buscarPorId(espId);
    if (!espectador) throw new AppError('Espectador não encontrado.', 404);

    const espetaculo = await this.espetaculosRepository.buscarPorId(espetId);
    if (!espetaculo) throw new AppError('Espetáculo não encontrado.', 404);

    const jaEmitido = await this.bilhetesRepository.buscarPorEspectadorEspetaculo(espId, espetId);
    if (jaEmitido) throw new AppError('Espectador já possui bilhete para este espetáculo.', 409);

    const totalEmitidos = await this.bilhetesRepository.contarPorEspetaculo(espetId);
    if (totalEmitidos >= espetaculo.lotacao) {
      throw new AppError('Espetáculo com lotação esgotada.', 422);
    }

    return this.bilhetesRepository.criar(espId, espetId);
  }

  async listarEspectadoresDoEspetaculo(espetaculoId) {
    const espetId = Number(espetaculoId);
    const espetaculo = await this.espetaculosRepository.buscarPorId(espetId);
    if (!espetaculo) throw new AppError('Espetáculo não encontrado.', 404);
    return this.bilhetesRepository.listarEspectadoresDoEspetaculo(espetId);
  }
}
