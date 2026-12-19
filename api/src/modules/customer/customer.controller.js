
import { db } from './../../config/db.js';




const addRequestPickup = async (req, res) => {
  const requestPickupInfo = req.body;
  const result =await db.collection('request-pickup').insertOne(requestPickupInfo)
  res.send(result)
  console.log(result);
  
  
};

export default { addRequestPickup };
