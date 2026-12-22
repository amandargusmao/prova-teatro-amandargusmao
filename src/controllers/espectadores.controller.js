export class EspectadoresController {
  constructor(espectadoresService) {
    this.espectadoresService = espectadoresService;
  }

  criar = async (req, res, next) => {
    try {
      const espectador = await this.espectadoresService.criar(req.body);
      res.status(201).json(espectador);
    } catch (e) {
      next(e);
    }
  };
}
