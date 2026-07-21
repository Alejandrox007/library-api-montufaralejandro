
const { calculateFine, isValidBookCode } = require('./book');

// ─── calculateFine() ──────────────────────────────────────────────────────────
describe('calculateFine()', () => {
  test('calcula correctamente la multa para 5 días', () => {
    expect(calculateFine(5)).toBe(2.50);
  });

  test('calcula correctamente la multa para 1 día', () => {
    expect(calculateFine(1)).toBe(0.50);
  });

  test('calcula correctamente la multa para 10 días', () => {
    expect(calculateFine(10)).toBe(5.00);
  });

  test('retorna 0 cuando daysLate es 0', () => {
    expect(calculateFine(0)).toBe(0);
  });

  test('lanza error cuando daysLate es negativo', () => {
    expect(() => calculateFine(-1)).toThrow('daysLate no puede ser negativo');
  });

  test('lanza error cuando daysLate es -10', () => {
    expect(() => calculateFine(-10)).toThrow('daysLate no puede ser negativo');
  });
});

// ─── isValidBookCode() ────────────────────────────────────────────────────────
describe('isValidBookCode()', () => {
  test('acepta código válido MON101', () => {
    expect(isValidBookCode('MON101')).toBe(true);
  });

  test('acepta código válido ABC999', () => {
    expect(isValidBookCode('ABC999')).toBe(true);
  });

  test('rechaza código con letras minúsculas', () => {
    expect(isValidBookCode('mon101')).toBe(false);
  });

  test('rechaza código con formato incorrecto (solo letras)', () => {
    expect(isValidBookCode('MONMON')).toBe(false);
  });

  test('rechaza código con formato incorrecto (solo números)', () => {
    expect(isValidBookCode('101101')).toBe(false);
  });

  test('rechaza código vacío', () => {
    expect(isValidBookCode('')).toBe(false);
  });

  test('rechaza null', () => {
    expect(isValidBookCode(null)).toBe(false);
  });

  test('rechaza undefined', () => {
    expect(isValidBookCode(undefined)).toBe(false);
  });

  test('rechaza código con longitud incorrecta', () => {
    expect(isValidBookCode('MO1')).toBe(false);
  });
});
