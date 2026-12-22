export class TeatrosController {
  constructor(teatrosService) {
    this.teatrosService = teatrosService;
  }

  listar = async (req, res, next) => {
    try {
      res.json(await this.teatrosService.listar());
    } catch (e) {
      next(e);
    }
  };

  criar = async (req, res, next) => {
    try {
      const teatro = await this.teatrosService.criar(req.body);
      res.status(201).json(teatro);
    } catch (e) {
      next(e);
    }
  };
}
