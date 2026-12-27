const testApi = (req, res)=>{
    const body = req.body
    console.log(body)
    res.send({mess: "body"})
}

export default {
    testApi
}