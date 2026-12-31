import { ObjectId } from "mongodb";
import { db } from "./../../config/db.js";
import SSLCommerzPayment from "sslcommerz-lts";
import { randomUUID } from "crypto";
const dbUsers = db.collection("user");
const requestPickup = db.collection("request-pickup");
const dbCatagory = db.collection("categories");
const dbServiceAreas = db.collection("services-area");
const dbPaymentRecord = db.collection("payments");
const dbNotifications = db.collection("notifications");
const dbRecycleDetails = db.collection("recycleRecords");

const VALID_SSL_STATUSES = new Set(["VALID", "VALIDATED"]);

const getSslComrz = () => {
  const sslcz = new SSLCommerzPayment(
    process.env.SSLCOMMERZ_STORE_ID,
    process.env.SSLCOMMERZ_STORE_PASSWORD,
    process.env.SSLCOMMERZ_STORE_IS_LIVE === "true",
  );
  return sslcz;
};

const clientUrl = (path, params = {}) => {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      query.set(key, String(value));
    }
  }
  const search = query.toString();
  return `${process.env.CLIENT_HOST_URL}${path}${search ? `?${search}` : ""}`;
};

const addRequestPickup = async (req, res) => {
  const requestPickupInfo = req.body;
  const authHeader = req.headers.authorization;
  const result = await db
    .collection("request-pickup")
    .insertOne(requestPickupInfo);

  const notiBody = {
    userId: "6b25641b80cfcf066dfcaa87",
    title: "New Pickup Request",
    message: "A new pickup request has been submitted by a customer.",
    timeLabel: new Date(),
    read: false,
    href: "/admin/dashboard/request",
  };
  const notifications = await dbNotifications.insertOne(notiBody);
  res.send(result);
};

const getRequestPickup = async (req, res) => {
  const { id } = req.params;
  const body = { customerId: id };
  const result = await requestPickup.find(body).sort({ createdAt: -1 }).toArray();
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
  // Only the verified gateway callback can mark a request as paid.
  if (payment === "PAID" || request === "PAID") {
    return res.status(403).send({
      success: false,
      message: "Payment must be verified by the gateway",
    });
  }

  const result = await requestPickup.updateOne(
    { _id: new ObjectId(requestId) },
    {
      $set: { request, payment },
    },
  );
  res.send(result);
};

const isAlreadyPaid = async (requestId, request) => {
  if (
    request.payment === "PAID" ||
    request.request === "PAID" ||
    request.request === "COMPLETED"
  ) {
    return true;
  }

  const paidPayment = await dbPaymentRecord.findOne({
    requestId,
    paymentStatus: "PAID",
  });
  return Boolean(paidPayment);
};

const payNow = async (req, res) => {
  try {
    const { requestId } = req.body;
    if (!requestId || !ObjectId.isValid(requestId)) {
      return res
        .status(400)
        .send({ success: false, message: "Invalid request id" });
    }

    const request = await requestPickup.findOne({
      _id: new ObjectId(requestId),
    });
    if (!request) {
      return res
        .status(404)
        .send({ success: false, message: "Pickup request not found" });
    }

    // Block paid/completed requests; failed or cancelled attempts can retry.
    if (await isAlreadyPaid(requestId, request)) {
      return res
        .status(409)
        .send({ success: false, message: "Payment already completed" });
    }

    const totalFee = Number(request.finalCollectionFee);

    if (!Number.isFinite(totalFee) || totalFee <= 0) {
      return res.status(400).send({
        success: false,
        message: "Final collection fee is not available",
      });
    }

    const transId = `TRNX-${randomUUID()}`;
    await dbPaymentRecord.insertOne({
      customerId: request.customerId,
      requestId,
      transactionId: transId,
      paymentAmount: totalFee,
      paymentMethod: null,
      paymentDate: new Date(),
      paymentStatus: "PENDING",
    });

    const data = {
      total_amount: totalFee,
      currency: "BDT",
      tran_id: transId, // unique per init
      success_url: `${process.env.SERVER_HOST_URL}/api/customer/success`,
      fail_url: `${process.env.SERVER_HOST_URL}/api/customer/fail`,
      cancel_url: `${process.env.SERVER_HOST_URL}/api/customer/cancel`,
      ipn_url: "http://localhost:3030/ipn",
      shipping_method: "Courier",
      product_name: "Computer.",
      product_category: "Electronic",
      product_profile: "general",
      cus_name: "Customer Name",
      cus_email: "customer@example.com",
      cus_add1: "Dhaka",
      cus_add2: "Dhaka",
      cus_city: "Dhaka",
      cus_state: "Dhaka",
      cus_postcode: "1000",
      cus_country: "Bangladesh",
      cus_phone: "01711111111",
      cus_fax: "01711111111",
      ship_name: "Customer Name",
      ship_add1: "Dhaka",
      ship_add2: "Dhaka",
      ship_city: "Dhaka",
      ship_state: "Dhaka",
      ship_postcode: 1000,
      ship_country: "Bangladesh",
    };

    const apiResponse = await getSslComrz().init(data);
    const gatewayUrl = apiResponse?.GatewayPageURL;

    if (!gatewayUrl) {
      await dbPaymentRecord.updateOne(
        { transactionId: transId, paymentStatus: "PENDING" },
        { $set: { paymentStatus: "FAILED", paymentDate: new Date() } },
      );
      return res.status(502).send({
        success: false,
        message: "Unable to start payment",
      });
    }

    // Gateway URL is returned so the client can redirect to SSLCommerz.
    return res.send({ url: gatewayUrl });
  } catch (error) {
    console.error("payNow error:", error);
    return res
      .status(500)
      .send({ success: false, message: "Unable to start payment" });
  }
};

const success = async (req, res) => {
  const { val_id, tran_id, amount } = req.body;
  const failureUrl = clientUrl("/payment/failure", {
    tran_id,
    amount,
    error: "verification_failed",
  });

  try {
    if (!val_id || !tran_id) {
      return res.redirect(failureUrl);
    }

    const payment = await dbPaymentRecord.findOne({ transactionId: tran_id });
    if (!payment) {
      return res.redirect(failureUrl);
    }

    // Only a server-side SSLCommerz validation can confirm a payment.
    const validationsRes = await getSslComrz().validate({ val_id });
    const isVerified =
      VALID_SSL_STATUSES.has(validationsRes?.status) &&
      validationsRes.tran_id === tran_id &&
      Number(validationsRes.amount) === Number(payment.paymentAmount);

    if (!isVerified) {
      return res.redirect(failureUrl);
    }

    // Guard against a second PAID payment for the same collection request.
    const anotherPaidPayment = await dbPaymentRecord.findOne({
      requestId: payment.requestId,
      paymentStatus: "PAID",
    });

    if (!anotherPaidPayment) {
      const paymentUpdate = await dbPaymentRecord.updateOne(
        { transactionId: tran_id, paymentStatus: { $ne: "PAID" } },
        {
          $set: {
            paymentStatus: "PAID",
            paymentDate: new Date(),
            paymentMethod: validationsRes.card_category ?? null,
            bankTransactionId: validationsRes.bank_tran_id ?? null,
          },
        },
      );

      // Process each transaction once, and never overwrite an already paid request.
      if (paymentUpdate.modifiedCount === 1) {
        await requestPickup.updateOne(
          { _id: new ObjectId(payment.requestId), payment: { $ne: "PAID" } },
          { $set: { payment: "PAID", request: "PAID" } },
        );

      

        const notiBody = {
          userId: payment.customerId,
          title: "Payment Completed",
          message:
            "Your payment for the pickup request was completed successfully.",
          timeLabel: new Date(),
          read: false,
          href: "/dashboard/payments",
        };
        await dbNotifications.insertOne(notiBody);
      }
    }

    return res.redirect(
      clientUrl("/payment/success", {
        tran_id,
        amount: validationsRes.amount ?? amount,
        bank_tran_id: validationsRes.bank_tran_id,
      }),
    );
  } catch (error) {
    console.error("payment success verification error:", error);
    return res.redirect(failureUrl);
  }
};

// Payment gateway callbacks never mark a request as paid.
const paymentCallback =
  (paymentStatus, clientPath, includeError = false) =>
  async (req, res) => {
    const { tran_id, amount, error } = req.body;

    try {
      if (tran_id) {
        await dbPaymentRecord.updateOne(
          { transactionId: tran_id, paymentStatus: { $ne: "PAID" } },
          { $set: { paymentStatus, paymentDate: new Date() } },
        );
      }

      return res.redirect(
        clientUrl(clientPath, {
          tran_id,
          amount,
          ...(includeError ? { error } : {}),
        }),
      );
    } catch (err) {
      console.error(`${paymentStatus} callback error:`, err);
      return res.redirect(clientUrl(clientPath));
    }
  };

const fail = paymentCallback("FAILED", "/payment/failure", true);
const cancel = paymentCallback("CANCELLED", "/payment/cancel");

const myProfile = async (req, res) => {
  const { id } = req.params;
  const result = await dbUsers.findOne({ _id: new ObjectId(id) });
  res.send(result);
};

const updateProfile = async (req, res) => {
  const { id } = req.params;
  const { _id, ...data } = req.body;
  console.log(id, data);
  const result = await dbUsers.updateOne(
    { _id: new ObjectId(id) },
    { $set: data },
  );
  res.send(result);
};

const allPayments = async (req, res) => {
  const { id } = req.params;
  const result = await dbPaymentRecord.find({ customerId: id }).toArray();
  res.send(result);
};

const recycleDetails = async (req, res)=>{
  const {id}= req.params
  console.log(id)
  const result = await dbRecycleDetails.findOne({_id: new ObjectId(id)})
  res.send(result)

  //  console.log("NEW CONTROLLER RUNNING");

  // res.send("NEW RESPONSE");
}

export default {
  addRequestPickup,
  getRequestPickup,
  getRequestPickupDetails,
  activeCategories,
  activeAreas,
  paymentRequest,
  payNow,
  success,
  fail,
  cancel,
  myProfile,
  updateProfile,
  allPayments,
  recycleDetails
};
