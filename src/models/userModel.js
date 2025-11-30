const usuarios = [
    {id: 1, nombre: "Gustavo", email: "gustavo@gmail.com", edad: 23, rango: "adulto"},
    {id: 2, nombre: "Uriel", email: "uriel@gmail.com", edad: 22, rango: "joven"},
    {id: 3, nombre: "Ana", email: "ana@gmail.com", edad: 15, rango: "joven"},
    {id: 4, nombre: "Federico", email: "fede@gmail.com", edad: 80, rango: "anciano"}
]

const getUsuarios = async () => {
    return await usuarios
}

const postUsuarios = async (user) => {
    user.id = usuarios[usuarios.length-1].id + 1
    usuarios.push(user)
    return await user
}

const putUsuarios = async (id, user) => {
    const index = usuarios.findIndex((e) => e.id == id)
    if(index == -1){
        return "Error. No se encontró el id."
    } else {
        user.id = Number(id)
        usuarios.splice(index, 1, user)
        return user
    }
}

const patchUsuarios = async (id, user) => {
    const index = usuarios.findIndex((e) => e.id == id)
    if(index == -1){
        return "Error. No se encontró el id."
    } else {
        const newUser = {...usuarios[index], ...user}
        usuarios.splice(index, 1, newUser)
        return newUser
    }
}

const deleteUsuarios = async (id) => {
    const index = usuarios.findIndex((e) => e.id == id)
    if (index != -1) {
        usuarios.splice(index, 1)
        return "El elemento fue eliminado correctamente."
    }
    return "El índice no existe."
}

export default {
    getUsuarios,
    postUsuarios,
    putUsuarios,
    patchUsuarios,
    deleteUsuarios
}