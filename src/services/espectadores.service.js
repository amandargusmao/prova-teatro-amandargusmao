import { AppError } from '../utils/appError.js';

export class EspectadoresService {
  constructor(espectadoresRepository) {
    this.espectadoresRepository = espectadoresRepository;
  }

  async criar(dados) {
    const existente = await this.espectadoresRepository.buscarPorEmail(dados.email);
    if (existente) {
      throw new AppError('Já existe um espectador cadastrado com este e-mail.', 409);
    }
    return this.espectadoresRepository.criar(dados);
  }
}
