const verifyCustomer = async (req, res, next) => {
  console.log(req.user)
  if (req.user.role !== "customer") {
    res.send({ message: "Forbidden" });
    return;
  }
  console.log("required role : customer")
  next();
};

export default verifyCustomer