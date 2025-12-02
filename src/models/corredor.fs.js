import fs from "fs"

const readFile = async () => {
    const data = await fs.promises.readFile("doc.json", "utf-8")
    return JSON.parse(data)
}

const getCorredores = async () => {
    const data = await readFile()
    return data
}

const postCorredores = async (cor) => {
    const corredores = await getCorredores()
    corredores.push(cor)
    await fs.promises.writeFile("doc.json", JSON.stringify(corredores))
    return cor
}

export default {
    getCorredores,
    postCorredores
}