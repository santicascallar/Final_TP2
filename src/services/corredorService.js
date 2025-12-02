import Factory from "../models/DAO/dao.factory.js"

const corredorModel = await Factory("MEM")

const getCorredores = async () => {
    const corredores = await corredorModel.getCorredores()
    return corredores
}

const postCorredores = async (cor) => {
    const corredores = await corredorModel.getCorredores()
    let listaIds = []
    for(let i = 0; i < corredores.length; i++){
        let distancia = distanciaGPS(cor.latitud, cor.longitud, corredores[i].latitud, corredores[i].longitud)
        //console.log(distancia)
        if(distancia < 50){
            listaIds.push(corredores[i].id)
        }
    }
    const corredor = await corredorModel.postCorredores(cor)
    return listaIds
}

export default {
    getCorredores,
    postCorredores
}

function distanciaGPS(lat1, lon1, lat2, lon2) {
    const R = 6371000; // radio terrestre en metros
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const lat1Rad = lat1 * Math.PI / 180;
    const lat2Rad = lat2 * Math.PI / 180;
    const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1Rad) *
    Math.cos(lat2Rad) *
    Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // distancia en metros
}