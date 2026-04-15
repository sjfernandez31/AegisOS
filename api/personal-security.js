module.exports = async (req, res) => {
  req.body = { ...(req.body || {}), toolCategory: 'personal-security' };
  return require('./analyze')(req, res);
};
