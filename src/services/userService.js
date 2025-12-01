import Factory from "../models/DAO/dao.factory.js"

const userModel = await Factory("MEM")

const getUsuarios = async () => {
    const usuarios = await userModel.getUsuarios()
    return usuarios
}

const postUsuarios = async (user) => {
    const usuario = await userModel.postUsuarios(user)
    return usuario
}

const putUsuarios = async (id, user) => {
    const usuario = await userModel.putUsuarios(id, user)
    return usuario
}

const patchUsuarios = async (id, user) => {
    const usuarios = await userModel.patchUsuarios(id, user)
    return usuarios
}

const deleteUsuarios = async (id) => {
    const usuarios = await userModel.deleteUsuarios(id)
    return usuarios
}

export default {
    getUsuarios,
    postUsuarios,
    putUsuarios,
    patchUsuarios,
    deleteUsuarios
}