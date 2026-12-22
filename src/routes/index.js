import { Router } from 'express';
import { TeatrosRepositoryPrisma } from '../repositories/teatros.repository.prisma.js';
import { EspetaculosRepositoryPrisma } from '../repositories/espetaculos.repository.prisma.js';
import { EspectadoresRepositoryPrisma } from '../repositories/espectadores.repository.prisma.js';
import { BilhetesRepositoryPrisma } from '../repositories/bilhetes.repository.prisma.js';
import { TeatrosService } from '../services/teatros.service.js';
import { EspetaculosService } from '../services/espetaculos.service.js';
import { EspectadoresService } from '../services/espectadores.service.js';
import { BilhetesService } from '../services/bilhetes.service.js';
import { TeatrosController } from '../controllers/teatros.controller.js';
import { EspetaculosController } from '../controllers/espetaculos.controller.js';
import { EspectadoresController } from '../controllers/espectadores.controller.js';
import { BilhetesController } from '../controllers/bilhetes.controller.js';
import {validarTeatro, validarEspetaculo, validarEspectador, validarBilhete} from '../middlewares/validacao.middleware.js';

export function criarRotas() {
  const teatrosRepo = new TeatrosRepositoryPrisma();
  const espetaculosRepo = new EspetaculosRepositoryPrisma();
  const espectadoresRepo = new EspectadoresRepositoryPrisma();
  const bilhetesRepo = new BilhetesRepositoryPrisma();
  const teatrosService = new TeatrosService(teatrosRepo);
  const espetaculosService = new EspetaculosService(espetaculosRepo, teatrosRepo);
  const espectadoresService = new EspectadoresService(espectadoresRepo);
  const bilhetesService = new BilhetesService(bilhetesRepo, espectadoresRepo, espetaculosRepo);
  const teatrosController = new TeatrosController(teatrosService);
  const espetaculosController = new EspetaculosController(espetaculosService);
  const espectadoresController = new EspectadoresController(espectadoresService);
  const bilhetesController = new BilhetesController(bilhetesService);

  const router = Router();

  router.get('/', (req, res) => res.redirect('/espetaculos'));
  router.get('/espetaculos', espetaculosController.pagina);
  router.get('/api/teatros', teatrosController.listar);
  router.post('/api/teatros', validarTeatro, teatrosController.criar);
  router.get('/api/espetaculos', espetaculosController.listarApi);
  router.post('/api/espetaculos', validarEspetaculo, espetaculosController.criar);
  router.post('/api/espectadores', validarEspectador, espectadoresController.criar);
  router.post('/api/bilhetes', validarBilhete, bilhetesController.emitir);
  router.get('/api/espetaculos/:id/espectadores', bilhetesController.listarEspectadores);

  return router;
}
