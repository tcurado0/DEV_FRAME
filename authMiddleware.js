const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({ error: 'No token provided' });
  const parts = auth.split(' ');
  if(parts.length !== 2) return res.status(401).json({ error: 'Token error' });
  const [scheme, token] = parts;
  if(!/^Bearer$/i.test(scheme)) return res.status(401).json({ error: 'Token malformatted' });
  jwt.verify(token, process.env.JWT_SECRET || 'devsecret', (err, decoded)=>{
    if(err) return res.status(401).json({ error: 'Token invalid' });
    req.userId = decoded.id;
    req.userRole = decoded.role;
    next();
  });
}
module.exports = authMiddleware;
