module.exports = async (req, res) => {
  req.body = { ...(req.body || {}), toolCategory: 'threat-analysis' };
  return require('./analyze')(req, res);
};
