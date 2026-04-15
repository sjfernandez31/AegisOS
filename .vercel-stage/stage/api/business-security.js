module.exports = async (req, res) => {
  req.body = { ...(req.body || {}), toolCategory: 'business-security' };
  return require('./analyze')(req, res);
};
