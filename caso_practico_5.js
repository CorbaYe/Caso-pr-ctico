const obtenerHoraMoscu = ()=>{
    const timestamp = 1000
    const fecha = new Date(timestamp)
    const opciones = {
        timeZone: 'Europe/Moscow',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric'
    }
    return fecha.toLocaleString('es-ES', opciones)
}

console.log('Hora de MOSCÚ con timestamp igual a 1000: ', obtenerHoraMoscu())