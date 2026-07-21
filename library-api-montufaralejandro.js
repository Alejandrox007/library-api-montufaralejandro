const express = require('express');
const { calculateFine, isValidBookCode } = require('./book');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// ─── Endpoint 1: GET / ────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Biblioteca Digital ESPE',
    estudiante: 'Alejandro Montufar',
    nrc: '30730',
    correo: 'lamontufar@espe.edu.ec',
  });
});

// ─── Endpoint 2: GET /book/:code ──────────────────────────────────────────────
app.get('/book/:code', (req, res) => {
  const { code } = req.params;

  if (!isValidBookCode(code)) {
    return res.status(400).json({
      error: 'Código de libro inválido. Formato requerido: AAA999 (ejemplo: MON101)',
    });
  }

  return res.json({
    code,
    title: `Libro ${code}`,
    available: true,
  });
});

// ─── Endpoint 3: GET /fine ────────────────────────────────────────────────────
app.get('/fine', (req, res) => {
  const daysLate = parseInt(req.query.daysLate, 10);

  if (isNaN(daysLate)) {
    return res.status(400).json({
      error: 'El parámetro daysLate es obligatorio y debe ser un número entero.',
    });
  }

  if (daysLate < 0) {
    return res.status(400).json({
      error: 'daysLate no puede ser negativo.',
    });
  }

  const fine = calculateFine(daysLate);
  return res.json({ daysLate, fine });
});

// ─── Iniciar servidor ─────────────────────────────────────────────────────────
if (require.main === module) {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Biblioteca Digital ESPE corriendo en http://localhost:${PORT}`);
  });
}

module.exports = app;
