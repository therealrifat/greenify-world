const verifyAdmin = async (req, res, next) => {
  if (req.user.role !== "admin") {
    res.send({ message: "Forbidden" });
    return;
  }
  next();
};

export default verifyAdmin