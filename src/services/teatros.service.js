export class TeatrosService {
  constructor(teatrosRepository) {
    this.teatrosRepository = teatrosRepository;
  }

  async listar() {
    return this.teatrosRepository.listarTodos();
  }

  async criar(dados) {
    return this.teatrosRepository.criar(dados);
  }
}
