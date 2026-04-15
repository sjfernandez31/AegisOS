module.exports = async (req, res) => {
  req.body = { ...(req.body || {}), toolCategory: 'network-security' };
  return require('./analyze')(req, res);
};
