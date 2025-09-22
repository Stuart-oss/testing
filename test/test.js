//const assert = require('assert'); //node
const chai = require('chai');
const assert = require('chai').assert;
const should = require('chai').should();
const expect = require('chai').expect;

const functionX = () => {
    return 'asdskdcmwi'
}
describe('Ejemplos con mocha', () => {
    it('Validando que el num 5 este en mi array', () => {
        assert.equal([1,2,3,4,5].length, 5)
    });
    it('quiero validar que 2+2 = 4', () => {
        const suma = 2 + 2;
        assert.equal(suma, 4);
    })

    it('validando la cantidad de elementos con should', () => {
        const array = [10, 20, 30, 40];clearImmediate
        array.should.have.lengthOf(4)
    })

    it('validando holaMundo es un string', () => {
        const holaMundo = functionX();
        holaMundo.should.be.a('string')
    })

    it('voy a validar la existencia de una propiedad de un obj', () => {
        const jwt = {
            expireIn: new Date(),
            user: 'Adrian',
            server: 'asdassd'
        };
        expect(jwt).to.have.property('user');
    })

    it('verificando promesas', () => {
        (2+2).should.equal(4);
    })
})

