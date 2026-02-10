function longitudCadenasArray(array_entrada){
    return array_entrada.map(nombre => nombre.length)
}

console.log(longitudCadenasArray(['Carlos', 'Pedro', 'Elisenda']))