#!/usr/bin/env node
/**
 * Calculadora CLI.
 *
 * Uso: node src/calculator.js <operação> <a> [b]
 *
 * Operações suportadas:
 *   add       - Adição (a + b)
 *   subtract  - Subtração (a - b)
 *   multiply  - Multiplicação (a * b)
 *   divide    - Divisão (a / b); divisão por zero gera erro
 *   modulo    - Módulo (resto de a / b); módulo por zero gera erro
 *   power     - Potência (a elevado a b)
 *   sqrt      - Raiz quadrada de a (um operando); número negativo gera erro
 */

/** Adição: retorna a + b. */
function addition(a, b) {
  return a + b;
}

/** Subtração: retorna a - b. */
function subtraction(a, b) {
  return a - b;
}

/** Multiplicação: retorna a * b. */
function multiplication(a, b) {
  return a * b;
}

/** Divisão: retorna a / b; lança erro se b for zero. */
function division(a, b) {
  if (b === 0) {
    throw new Error('divisão por zero');
  }
  return a / b;
}

/** Módulo: retorna o resto da divisão de a por b; lança erro se b for zero. */
function modulo(a, b) {
  if (b === 0) {
    throw new Error('módulo por zero');
  }
  return a % b;
}

/** Potência: retorna base elevada a exponent. */
function power(base, exponent) {
  return base ** exponent;
}

/** Raiz quadrada: retorna a raiz quadrada de n; lança erro se n for negativo. */
function squareRoot(n) {
  if (n < 0) {
    throw new Error('raiz quadrada de número negativo');
  }
  return Math.sqrt(n);
}

const operations = {
  add: addition,
  subtract: subtraction,
  multiply: multiplication,
  divide: division,
  modulo,
  power,
  sqrt: squareRoot,
};

// Operações que recebem apenas um operando.
const unaryOperations = new Set(['sqrt']);

function main(argv) {
  const [op, ...rawOperands] = argv;
  const usage = 'Uso: node calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b> | sqrt <a>';

  if (!op) {
    console.error(usage);
    return 1;
  }
  if (!Object.hasOwn(operations, op)) {
    console.error(
      `Erro: operação inválida "${op}". Use add, subtract, multiply, divide, modulo, power ou sqrt.`
    );
    return 1;
  }

  const arity = unaryOperations.has(op) ? 1 : 2;
  if (rawOperands.length < arity) {
    console.error(usage);
    return 1;
  }

  const operands = rawOperands.slice(0, arity).map((raw) => (raw.trim() === '' ? NaN : Number(raw)));
  if (operands.some(Number.isNaN)) {
    console.error('Erro: os operandos devem ser números.');
    return 1;
  }

  try {
    console.log(operations[op](...operands));
    return 0;
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = {
  addition,
  subtraction,
  multiplication,
  division,
  modulo,
  power,
  squareRoot,
};
