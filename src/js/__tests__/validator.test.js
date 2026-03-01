import Validator from '../Validator';

describe('Validator', () => {
  let validator;

  beforeEach(() => {
    validator = new Validator();
  });

  test('должен допускать валидные имена', () => {
    expect(validator.validateUsername('ivan')).toBe(true);
    expect(validator.validateUsername('ivan-petrov')).toBe(true);
    expect(validator.validateUsername('ivan_petrov')).toBe(true);
    expect(validator.validateUsername('ivan123petrov')).toBe(true);
  });

  test('должен отклонять имена с недопустимыми символами', () => {
    expect(validator.validateUsername('ivan@petrov')).toBe(false);
    expect(validator.validateUsername('ivan$petrov')).toBe(false);
  });

  test('должен отклонять имена, начинающиеся с недопустимого символа', () => {
    expect(validator.validateUsername('1ivan')).toBe(false);
    expect(validator.validateUsername('-ivan')).toBe(false);
    expect(validator.validateUsername('_ivan')).toBe(false);
  });

  test('должен отклонять имена, заканчивающиеся недопустимым символом', () => {
    expect(validator.validateUsername('ivan1')).toBe(false);
    expect(validator.validateUsername('ivan-')).toBe(false);
    expect(validator.validateUsername('ivan_')).toBe(false);
  });

  test('должен отклонять имена с более чем тремя цифрами подряд', () => {
    expect(validator.validateUsername('ivan1234petrov')).toBe(false);
  });

  test('должен отклонять пустую строку', () => {
    expect(validator.validateUsername('')).toBe(false);
  });
});