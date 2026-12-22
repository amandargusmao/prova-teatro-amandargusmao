export class BilhetesController {
  constructor(bilhetesService) {
    this.bilhetesService = bilhetesService;
  }

  emitir = async (req, res, next) => {
    try {
      const bilhete = await this.bilhetesService.emitir(req.body);
      res.status(201).json(bilhete);
    } catch (e) {
      next(e);
    }
  };

  listarEspectadores = async (req, res, next) => {
    try {
      const espectadores = await this.bilhetesService.listarEspectadoresDoEspetaculo(
        Number(req.params.id)
      );
      res.json(espectadores);
    } catch (e) {
      next(e);
    }
  };
}
