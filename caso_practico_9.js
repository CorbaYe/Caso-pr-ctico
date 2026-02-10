const crypto = require('crypto')

const hashObjetivo = '49f68a5c8493ec2c0bf489821c21fc3b'
const abecedario = 'abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ0123456789'

console.log(`Iniciando ataque fuerza bruta...`)

for (let i = 0; i < abecedario.length; i++){
    for (let j = 0; j < abecedario.length; j++){
        const posibleContrasenha = abecedario[i] + abecedario[j]
        const posibleContrasenhaHash = crypto
                                        .createHash('md5')
                                        .update(posibleContrasenha)
                                        .digest('hex')
        if (posibleContrasenhaHash === hashObjetivo){
            console.log(`Hash encontrado, La contraseña es: "${posibleContrasenha}"`)
            process.exit()
        }
    }
}