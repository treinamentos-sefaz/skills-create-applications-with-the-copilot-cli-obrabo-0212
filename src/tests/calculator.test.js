const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { add, subtract, multiply, divide } = require('../calculator');

const CLI = path.join(__dirname, '..', 'calculator.js');
const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

describe('add', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('números negativos', () => expect(add(-2, -3)).toBe(-5));
  test('positivo + negativo', () => expect(add(5, -8)).toBe(-3));
  test('zero é elemento neutro', () => expect(add(7, 0)).toBe(7));
  test('decimais', () => expect(add(0.5, 0.25)).toBeCloseTo(0.75));
  test('0.1 + 0.2 ≈ 0.3', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
});

describe('subtract', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtract(5, 7)).toBe(-2));
  test('subtrair negativo', () => expect(subtract(5, -3)).toBe(8));
  test('subtrair zero', () => expect(subtract(9, 0)).toBe(9));
  test('decimais', () => expect(subtract(1.5, 0.25)).toBeCloseTo(1.25));
});

describe('multiply', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('multiplicar por zero', () => expect(multiply(123, 0)).toBe(0));
  test('negativo * positivo', () => expect(multiply(-4, 3)).toBe(-12));
  test('negativo * negativo', () => expect(multiply(-4, -3)).toBe(12));
  test('multiplicar por um', () => expect(multiply(8, 1)).toBe(8));
  test('decimais', () => expect(multiply(0.5, 0.5)).toBeCloseTo(0.25));
});

describe('divide', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(divide(7, 2)).toBe(3.5));
  test('negativo / positivo', () => expect(divide(-10, 2)).toBe(-5));
  test('negativo / negativo', () => expect(divide(-10, -2)).toBe(5));
  test('zero dividido por número', () => expect(divide(0, 5)).toBe(0));
  test('divisão por zero lança erro', () => {
    expect(() => divide(10, 0)).toThrow('divisão por zero');
  });
  test('zero dividido por zero lança erro', () => {
    expect(() => divide(0, 0)).toThrow('divisão por zero');
  });
});

describe('CLI', () => {
  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
  ])('%j imprime %s', (args, expected) => {
    const r = run(...args);
    expect(r.status).toBe(0);
    expect(r.stdout.trim()).toBe(expected);
  });

  test('divisão por zero retorna erro claro', () => {
    const r = run('divide', '10', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('divisão por zero');
  });

  test('operando não numérico', () => {
    const r = run('add', 'x', '2');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('devem ser números');
  });

  test('operando vazio', () => {
    expect(run('add', '', '2').status).toBe(1);
  });

  test('operação inválida', () => {
    const r = run('power', '2', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('operação inválida');
  });

  test('argumentos ausentes mostram uso', () => {
    const r = run('add', '2');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Uso:');
  });
});
