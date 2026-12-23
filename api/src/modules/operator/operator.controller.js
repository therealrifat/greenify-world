

 const getPickupRequest = async (req,res)=>{
     const { id } = req.params;
    res.send({mess: "hello kamla"})
}

export default {
    getPickupRequest
}