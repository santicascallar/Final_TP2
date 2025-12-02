const corredores = [
    {id: "COR123", latitud: -34.60162447203735, longitud: -58.447644778182806},
]

const getCorredores = async () => {
    return await corredores
}

const postCorredores = async (cor) => {
    corredores.push(cor)
    return await cor
}

export default {
    getCorredores,
    postCorredores
}