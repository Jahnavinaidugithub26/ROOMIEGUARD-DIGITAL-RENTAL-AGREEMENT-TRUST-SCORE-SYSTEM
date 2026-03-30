const calculateTrustScore = (user, paymentsOnTime, disputesCount) => {
  let score = 100;

  score += paymentsOnTime * 2;
  score -= disputesCount * 5;

  if (score > 100) score = 100;
  if (score < 0) score = 0;

  return score;
};

module.exports = calculateTrustScore;