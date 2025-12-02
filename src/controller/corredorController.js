import corredorService from "../services/corredorService.js";

const getCorredores = async (req, res) => {
    const corredores = await corredorService.getCorredores()
    try {
        res.status(200).json({
            status: "success",
            message: "Ok",
            data: corredores
        });
    } catch (error){
        res.status(500).json({
            status: "error",
            data: error,
        });
    }
}

const postCorredores = async (req, res) => {
    try {
    const cor = req.body
    const corredor = await corredorService.postCorredores(cor)

    res.status(201).json({
      status: "success",
      data: corredor
    })
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    })
  }
}

export default {
    getCorredores,
    postCorredores
}