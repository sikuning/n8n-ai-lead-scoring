module.exports = function logLead(data) {
  return {
    timestamp: new Date().toISOString(),
    email: data.email,
    score: data.score,
    route: data.route
  };
};
