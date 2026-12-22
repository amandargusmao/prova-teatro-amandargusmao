import { AppError } from '../utils/appError.js';

export class EspetaculosService {
  constructor(espetaculosRepository, teatrosRepository) {
    this.espetaculosRepository = espetaculosRepository;
    this.teatrosRepository = teatrosRepository;
  }

  async listar() {
    return this.espetaculosRepository.listarTodos();
  }

  async criar(dados) {
    const teatro = await this.teatrosRepository.buscarPorId(Number(dados.teatroId));
    if (!teatro) {
      throw new AppError('Teatro não encontrado.', 404);
    }

    return this.espetaculosRepository.criar({
      titulo: dados.titulo.trim(),
      data: dados.data,
      lotacao: Number(dados.lotacao),
      teatroId: Number(dados.teatroId),
    });
  }
}
