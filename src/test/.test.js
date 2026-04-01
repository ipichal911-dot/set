const { Team } = require('../js/team.js');

describe('Team', () => {
  let team;

  beforeEach(() => {
    team = new Team();
  });

  test('конструктор инициализирует members как пустой Set', () => {
    expect(team.members).toBeInstanceOf(Set);
    expect(team.members.size).toBe(0);
  });

  test('add() добавляет персонажа в команду', () => {
    const character = { name: 'test-character' };
    team.add(character);
    expect(team.members.has(character)).toBe(true);
    expect(team.members.size).toBe(1);
  });

  test('add() выбрасывает ошибку при попытке добавить дубликат', () => {
    const character = { name: 'duplicate' };
    team.add(character);

    expect(() => team.add(character)).toThrow(`Персонаж ${character.name} уже существует в команде`);
  });

  test('addAll() добавляет несколько персонажей', () => {
    const char1 = { name: 'char1' };
    const char2 = { name: 'char2' };
    const char3 = { name: 'char3' };

    team.addAll(char1, char2, char3);

    expect(team.members.has(char1)).toBe(true);
    expect(team.members.has(char2)).toBe(true);
    expect(team.members.has(char3)).toBe(true);
    expect(team.members.size).toBe(3);
  });

  test('addAll() игнорирует дубликаты (Set удаляет повторы)', () => {
    const character = { name: 'unique' };

    team.addAll(character, character, character);

    expect(team.members.size).toBe(1);
    expect(team.members.has(character)).toBe(true);
  });

  test('toArray() возвращает массив из элементов Set', () => {
    const char1 = { name: 'a' };
    const char2 = { name: 'b' };

    team.add(char1);
    team.add(char2);

    const result = team.toArray();

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(2);
    expect(result).toEqual(expect.arrayContaining([char1, char2]));
  });

  test('toArray() возвращает пустой массив для пустой команды', () => {
    const result = team.toArray();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(0);
  });
});