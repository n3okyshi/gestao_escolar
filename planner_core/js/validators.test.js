import test from 'node:test';
import assert from 'node:assert';
import { validators, ValidationError } from './validators.js';

test('validators.nota', async (t) => {
    await t.test('should validate valid notes', () => {
        assert.strictEqual(validators.nota(0), 0);
        assert.strictEqual(validators.nota(5), 5);
        assert.strictEqual(validators.nota(10), 10);
        assert.strictEqual(validators.nota('7.5'), 7.5);
    });

    await t.test('should throw error for non-numeric inputs', () => {
        assert.throws(() => validators.nota('abc'), (err) => {
            return err instanceof ValidationError && err.codigo === 'NOTA_INVALIDA';
        });
        assert.throws(() => validators.nota(undefined), (err) => {
            return err instanceof ValidationError && err.codigo === 'NOTA_INVALIDA';
        });
        assert.throws(() => validators.nota(NaN), (err) => {
            return err instanceof ValidationError && err.codigo === 'NOTA_INVALIDA';
        });
        assert.throws(() => validators.nota({}), (err) => {
            return err instanceof ValidationError && err.codigo === 'NOTA_INVALIDA';
        });
    });

    await t.test('should throw error for notes out of range', () => {
        assert.throws(() => validators.nota(-0.1), (err) => {
            return err instanceof ValidationError && err.codigo === 'NOTA_INTERVALO';
        });
        assert.throws(() => validators.nota(11), (err) => {
            return err instanceof ValidationError && err.codigo === 'NOTA_INTERVALO';
        });
        assert.throws(() => validators.nota(Infinity), (err) => {
            return err instanceof ValidationError && err.codigo === 'NOTA_INTERVALO';
        });
        assert.throws(() => validators.nota(-Infinity), (err) => {
            return err instanceof ValidationError && err.codigo === 'NOTA_INTERVALO';
        });
    });

    await t.test('should handle edge cases that convert to numbers', () => {
        // Number(null) is 0
        assert.strictEqual(validators.nota(null), 0);
        // Number('') is 0
        assert.strictEqual(validators.nota(''), 0);
        // Number(' ') is 0
        assert.strictEqual(validators.nota(' '), 0);
        // Number(true) is 1
        assert.strictEqual(validators.nota(true), 1);
        // Number(false) is 0
        assert.strictEqual(validators.nota(false), 0);
    });
});
