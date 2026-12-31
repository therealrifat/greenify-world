const verifyOperator = async (req, res, next) => {
  if (req.user.role !== "operator") {
    res.send({ message: "Forbidden" });
    return;
  }
  next();
};

export default verifyOperator