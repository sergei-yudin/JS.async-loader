import GameSavingLoader from '../src/GameSavingLoader.js';
import GameSaving from '../src/GameSaving.js';

import read from '../src/reader.js';

jest.mock('../src/reader.js');
const { default: readReal } = jest.requireActual('../src/reader.js');

test('reader реально возвращает ArrayBuffer', async () => {
    const buffer = await readReal();

    expect(buffer).toBeInstanceOf(ArrayBuffer);
});
function createBuffer(str) {
    const buffer = new ArrayBuffer(str.length * 2);
    const view = new Uint16Array(buffer);

    for (let i = 0; i < str.length; i += 1) {
        view[i] = str.charCodeAt(i);
    }

    return buffer;
}

test('успешная загрузка (resolve)', async () => {
    const data = '{"id":1,"created":1,"userInfo":{"id":1,"name":"A","level":1,"points":10}}';

    read.mockResolvedValue(createBuffer(data));

    const result = await GameSavingLoader.load();

    expect(result).toBeInstanceOf(GameSaving);
    expect(result.id).toBe(1);
});

test('ошибка загрузки (reject)', async () => {
    read.mockRejectedValue(new Error('fail'));

    await expect(GameSavingLoader.load()).rejects.toThrow('Ошибка загрузки');
});