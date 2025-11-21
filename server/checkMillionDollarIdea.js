const checkMillionDollarIdea = (req, res, next) => {
  const { numWeeks, weeklyRevenue } = req.body;
  const totalRevenue = Number(numWeeks) * Number(weeklyRevenue);
  if (isNaN(totalRevenue) || totalRevenue < 1000000) {
    return res.status(400).send();
  }
  next();

};

// Leave this exports assignment so that the function can be used elsewhere
module.exports = checkMillionDollarIdea;
