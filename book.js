const FINE_PER_DAY = 0.50;
const BOOK_CODE_REGEX = /^[A-Z]{3}\d{3}$/;


function calculateFine(daysLate) {
  if (daysLate < 0) {
    throw new Error('daysLate no puede ser negativo');
  }
  return parseFloat((daysLate * FINE_PER_DAY).toFixed(2));
}


function isValidBookCode(code) {
  if (!code || typeof code !== 'string') {
    return false;
  }
  return BOOK_CODE_REGEX.test(code);
}

module.exports = { calculateFine, isValidBookCode };

