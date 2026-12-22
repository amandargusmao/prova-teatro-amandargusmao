const DATA_ISO = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_SIMPLES = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarTeatro(req, res, next) {
  const { nome, cidade } = req.body ?? {};
  const erros = [];

  if (typeof nome !== 'string' || nome.trim().length === 0) {
    erros.push('nome é obrigatório');
  }
  if (typeof cidade !== 'string' || cidade.trim().length === 0) {
    erros.push('cidade é obrigatória');
  }

  if (erros.length > 0) return res.status(400).json({ erros });
  next();
}

export function validarEspetaculo(req, res, next) {
  const { titulo, data, lotacao, teatroId } = req.body ?? {};
  const erros = [];

  if (typeof titulo !== 'string' || titulo.trim().length === 0) {
    erros.push('titulo é obrigatório');
  }
  if (typeof data !== 'string' || !DATA_ISO.test(data)) {
    erros.push('data deve estar no formato AAAA-MM-DD');
  }
  if (!Number.isInteger(Number(lotacao)) || Number(lotacao) <= 0) {
    erros.push('lotacao deve ser inteiro maior que zero');
  }
  if (!Number.isInteger(Number(teatroId)) || Number(teatroId) < 1) {
    erros.push('teatroId inválido');
  }

  if (erros.length > 0) return res.status(400).json({ erros });
  next();
}

export function validarEspectador(req, res, next) {
  const { nome, email } = req.body ?? {};
  const erros = [];

  if (typeof nome !== 'string' || nome.trim().length === 0) {
    erros.push('nome é obrigatório');
  }
  if (typeof email !== 'string' || !EMAIL_SIMPLES.test(email.trim())) {
    erros.push('email inválido');
  }

  if (erros.length > 0) return res.status(400).json({ erros });
  next();
}

export function validarBilhete(req, res, next) {
  const { espectadorId, espetaculoId } = req.body ?? {};
  const erros = [];

  if (!Number.isInteger(Number(espectadorId)) || Number(espectadorId) < 1) {
    erros.push('espectadorId inválido');
  }
  if (!Number.isInteger(Number(espetaculoId)) || Number(espetaculoId) < 1) {
    erros.push('espetaculoId inválido');
  }

  if (erros.length > 0) return res.status(400).json({ erros });
  next();
}
