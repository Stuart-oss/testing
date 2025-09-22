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

test('Verificacion', async () => {
    expect(2+2).toBe(4)
})