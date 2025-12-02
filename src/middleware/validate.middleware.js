const validatePost = async (req, res, next) => {
    if (!req.body.id || !req.body.latitud || !req.body.longitud) {
        return res.send("Error, faltan datos!")
    }
    if(req.body.id.length != 6 || typeof req.body.latitud != 'number' || typeof req.body.longitud != 'number'){
        return res.send("Datos incorrectos!")
    }
    next()
}

export default{
    validatePost
}