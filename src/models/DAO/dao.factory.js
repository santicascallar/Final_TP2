import userModelMemory from "../userModel.js"
import userModelFs from "../user.fs.js"

const Factory = async (type) => {
    switch (type) {
        case "MEM":
            console.log("Persistiendo en la memoria del servidor.")
            return await userModelMemory
        case "FS":
            console.log("Persistiendo en File System.")
            return await userModelFs
        default:
            console.log("Persistiendo en la memoria default.")
            return await userModelMemory
    }
}

export default Factory