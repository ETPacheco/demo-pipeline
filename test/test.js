const assert = require('assert');
const saludar = require('../app');

describe('Prueba de la función saludar', () => {
    it('Debería saludar a Evaristo', () => {
        assert.strictEqual(saludar('Evaristo'), 'Hola, Evaristo!');
    });
});