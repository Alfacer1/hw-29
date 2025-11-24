const { ageClassification } = require('./functions');

describe('Тестування функції ageClassification', () => {

  test.each([
    [-1, null],
    [122.01, null],
    [150, null],
    
    [0, 'Дитинство'],
    [1, 'Дитинство'],
    [24, 'Дитинство'], 

    [24.01, 'Молодість'],
    [30, 'Молодість'],
    [44, 'Молодість'],

    [44.01, 'Зрілість'],
    [55, 'Зрілість'],
    [65, 'Зрілість'],

    [65.1, 'Старість'],
    [70, 'Старість'],
    [75, 'Старість'],

    [75.01, 'Довголіття'],
    [85, 'Довголіття'],
    [90, 'Довголіття'],

    [90.01, 'Рекорд'],
    [110, 'Рекорд'],
    [122, 'Рекорд'],

  ])('повертає %s для віку %d', (age, expected) => {
    expect(ageClassification(age)).toBe(expected);
  });
});


const { weekFn } = require('./functions');

describe('Тестування функції weekFn', () => {
  test('повертає назви днів тижня для чисел від 1 до 7', () => {
    expect(weekFn(1)).toBe('Понеділок');
    expect(weekFn(3)).toBe('Середа');
    expect(weekFn(7)).toBe('Неділя');
  });

  test('повертає null для невідповідних значень', () => {
    expect(weekFn(0)).toBeNull();
    expect(weekFn(8)).toBeNull();
    expect(weekFn(9)).toBeNull();
    expect(weekFn(1.5)).toBeNull();
    expect(weekFn('2')).toBeNull(); 
    expect(weekFn(null)).toBeNull();
    expect(weekFn(undefined)).toBeNull();
    expect(weekFn({})).toBeNull();
  });
});