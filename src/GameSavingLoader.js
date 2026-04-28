import read from './reader.js';
import json from './parser.js';
import GameSaving from './GameSaving.js';

export default class GameSavingLoader {
    static async load() {
        try {
            const buffer = await read();
            const data = await json(buffer);
            const parsed = JSON.parse(data);

            return new GameSaving(parsed);
        } catch (e) {
            throw new Error('Ошибка загрузки', { cause: e });
        }
    }
}