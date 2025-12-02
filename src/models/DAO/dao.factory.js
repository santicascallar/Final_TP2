import corredorModelMemory from "../corredorModel.js"
import corredorModelFs from "../corredor.fs.js"

const Factory = async (type) => {
    switch (type) {
        case "MEM":
            console.log("Persistiendo en la memoria del servidor.")
            return await corredorModelMemory
        case "FS":
            console.log("Persistiendo en File System.")
            return await corredorModelFs
        default:
            console.log("Persistiendo en la memoria default.")
            return await corredorModelMemory
    }
}

export default Factory