import { describe, expect, test } from 'vitest';
import { add, subtract, multiply } from './math.helpers';

//Se usa para que se esta probando en especifico. Un agrupador de pruebas.
//Preferiblemente se debe agrupar un describe por seccióna  relizar
describe('add', () => {
    //se puede agrupar más de dos test, sin embargo se recomienda hacerlo a nivel raiz
    test(' should add two positives numbers', () => {
        //console.log('Hola Mundo');

        //!Test steps
        //! 1. Arrange [Arreglar/Preparar]
        const a = 1;
        const b = 2;


        //! 2. Act [Actuar/Ejecutar]
        const result = add(a, b);


        //! 3. Assert [Asertar/Comprobar]
        expect(result).toBe(a + b);
        console.log({result});
    });

    // test('Should subtract', () => {
    //     //! 1. Arrange [Arreglar/Preparar]
    //     const a = -6;
    //     const b = -2;


    //     //! 2. Act [Actuar/Ejecutar]
    //     const result = add(a, b);


    //     //! 3. Assert [Asertar/Comprobar]
    //     expect(result).toBe(a + b);
    // });

});

describe('subtract', () => {
    test('Should subtract', () => {
        //!Test steps
        //! 1. Arrange [Arreglar/Preparar]
        const a = 15;
        const b = 3;

        //! 2. Act [Actuar/Ejecutar]
        const result = subtract(a, b);

        //! 3. Assert [Asertar/Comprobar]
        expect(result).toBe(a - b);
        console.log({result});
    });
        
});

describe('multiply', () => {
    test('Should multiplay', () => {
        //!Test steps
        //! 1. Arrange [Arreglar/Preparar]
        const a = 25;
        const b = 5;

        //! 2. Act [Actuar/Ejecutar]
        const result = multiply(a, b);

        //! 3. Assert [Asertar/Comprobar]
        expect(result).toBe(a * b);
        console.log({result});
    });

});