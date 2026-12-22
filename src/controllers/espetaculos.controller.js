export class EspetaculosController {
  constructor(espetaculosService) {
    this.espetaculosService = espetaculosService;
  }

  listarApi = async (req, res, next) => {
    try {
      res.json(await this.espetaculosService.listar());
    } catch (e) {
      next(e);
    }
  };

  criar = async (req, res, next) => {
    try {
      const espetaculo = await this.espetaculosService.criar(req.body);
      res.status(201).json(espetaculo);
    } catch (e) {
      next(e);
    }
  };

  pagina = async (req, res, next) => {
    try {
      res.render('espetaculos/index', {
        titulo: 'Espetáculos',
        espetaculos: await this.espetaculosService.listar(),
      });
    } catch (e) {
      next(e);
    }
  };
}
