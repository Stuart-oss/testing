const palindrome = word => {
  return new Promise((resolve,reject) => {
    if(!word) reject('la palabra no existe');
    const palabraInvertida= word.split('').reverse().join('');
    resolve(palabraInvertida)
  })
}

const palindrome2 = word => {
  return new Promise((resolve,reject) => {
    if(!word) reject('la palabra no existe');
    const palabraInvertida= word.split('').reverse().join('');
    resolve(palabraInvertida)
  })
}

describe('Este es sun demo', () => {
  test('Quiero verificar que hola sea igual a aloh', async () => {
    const response = await palindrome('hola');
    expect(response).toBe('aloh')
  })
})


