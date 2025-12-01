import fs from "fs"

const readFile = async () => {
    const data = await fs.promises.readFile("doc.json", "utf-8")
    return JSON.parse(data)
}

const getUsuarios = async () => {
    const data = await readFile()
    return data
}

const postUsuarios = async (user) => {
    const usuarios = await getUsuarios()
    usuarios.push(user)
    await fs.promises.writeFile("doc.json", JSON.stringify(usuarios))
    return user
}

const putUsuarios = async (id, user) => {
    const usuarios = await getUsuarios()
    const index = usuarios.findIndex((e) => e.id == id)
    if(index == -1){
        return "Error. No se encontró el id."
    } else {
        user.id = Number(id)
        usuarios[index] = user
        await fs.promises.writeFile("doc.json", JSON.stringify(usuarios, null, 2))
        return user
    }
}

const patchUsuarios = async (id, user) => {
    const usuarios = await getUsuarios()
    const index = usuarios.findIndex((e) => e.id == id)
    if(index == -1){
        return "Error. No se encontró el id."
    } else {
        const newUser = { ...usuarios[index], ...user, id: Number(id) };
        usuarios[index] = newUser;
        await fs.promises.writeFile("doc.json", JSON.stringify(usuarios, null, 2));
        return newUser
    }
}

const deleteUsuarios = async (id) => {
    const usuarios = await getUsuarios()
    const index = usuarios.findIndex((e) => e.id == id)
    if (index != -1) {
        usuarios.splice(index, 1)
        await fs.promises.writeFile("doc.json", JSON.stringify(usuarios, null, 2));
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