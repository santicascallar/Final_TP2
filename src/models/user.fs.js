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
    console.log(usuarios)
    await fs.promises.writeFile("doc.json", JSON.stringify(usuarios))
    return user
}

export default {
    getUsuarios,
    postUsuarios
}