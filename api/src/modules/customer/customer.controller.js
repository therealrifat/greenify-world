import { ObjectId } from "mongodb";
import { db } from "./../../config/db.js";
import SSLCommerzPayment from "sslcommerz-lts"
const dbUsers = db.collection("user");
const requestPickup = db.collection("request-pickup");
const dbCatagory = db.collection("categories");
const dbServiceAreas = db.collection("services-area");

const addRequestPickup = async (req, res) => {
  const requestPickupInfo = req.body;
  const authHeader = req.headers.authorization;
  const result = await db
    .collection("request-pickup")
    .insertOne(requestPickupInfo);
  res.send(result);
  console.log(authHeader);
};

const getRequestPickup = async (req, res) => {
  const { id } = req.params;
  const body = { customerId: id };
  const result = await requestPickup.find(body).toArray();
  res.send(result);
};
const getRequestPickupDetails = async (req, res) => {
  const { reqId } = req.params;

  const query = { _id: new ObjectId(reqId) };
  console.log(query);

  const result = await requestPickup.findOne(query);
  res.send(result);
};

const activeCategories = async (req, res) => {
  const query = { status: "active" };

  const result = await dbCatagory.find(query).toArray();
  res.send(result);
};
const activeAreas = async (req, res) => {
  const query = { status: "active" };
  const result = await dbServiceAreas.find(query).toArray();
  res.send(result);
};

const paymentRequest = async (req, res) => {
  const { requestId, request, payment } = req.body;
  const result = await requestPickup.updateOne(
    {_id: new ObjectId(requestId)},
    {
      $set: {request,payment},
    }

  )
  res.send(result);
};


const payNow = async(req, res)=>{
    const data = {
        total_amount: 1000,
        currency: 'BDT',
        tran_id: "TRNX42555", // unique per init
        success_url: 'http://localhost:3000/payment/success',
        fail_url: 'http://localhost:3000/payment/failure',
        cancel_url: 'http://localhost:3000/payment/cancel',
        ipn_url: 'http://localhost:3030/ipn',
        shipping_method: 'Courier',
        product_name: 'Computer.',
        product_category: 'Electronic',
        product_profile: 'general',
        cus_name: 'Customer Name',
        cus_email: 'customer@example.com',
        cus_add1: 'Dhaka',
        cus_add2: 'Dhaka',
        cus_city: 'Dhaka',
        cus_state: 'Dhaka',
        cus_postcode: '1000',
        cus_country: 'Bangladesh',
        cus_phone: '01711111111',
        cus_fax: '01711111111',
        ship_name: 'Customer Name',
        ship_add1: 'Dhaka',
        ship_add2: 'Dhaka',
        ship_city: 'Dhaka',
        ship_state: 'Dhaka',
        ship_postcode: 1000,
        ship_country: 'Bangladesh',
    };

    const sslcz = new SSLCommerzPayment(
        process.env.SSLCOMMERZ_STORE_ID,
        process.env.SSLCOMMERZ_STORE_PASSWORD,
        process.env.SSLCOMMERZ_STORE_IS_LIVE==="true")

        sslcz.init(data).then(apiResponse => {
            console.log(apiResponse)
        // Redirect the user to payment gateway
        let GatewayPageURL = apiResponse.GatewayPageURL
        res.send({url: GatewayPageURL,})
        console.log('Redirecting to: ', GatewayPageURL)
    });
}

const myProfile= async (req, res)=>{
  const {id} = req.params
  const result = await dbUsers.findOne({_id: new ObjectId(id)})
  res.send(result)
}
const updateProfile= async (req, res)=>{
  const {id} = req.params
  const {_id,...data} = req.body
  console.log(id, data)
  const result = await dbUsers.updateOne({_id: new ObjectId(id)},{ $set: data })
  res.send(result)
}

export default {
  addRequestPickup,
  getRequestPickup,
  getRequestPickupDetails,
  activeCategories,
  activeAreas,
  paymentRequest,
  payNow,
  myProfile,
  updateProfile
};
