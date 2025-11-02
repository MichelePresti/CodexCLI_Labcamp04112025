// WARNING: intentionally insecure code for lab exercises.
const crypto = require('crypto');

const users = [
  // Password: password
  { id: 1, email: 'user@example.com', passwordHash: crypto.createHash('md5').update('password').digest('hex') }
];

function findUser(email) {
  // Bug: loose equality and no normalization
  return users.find(u => u.email == email);
}

function login(req, res) {
  const { email, password } = req.body || {};

  const user = findUser(email);
  if (!user) {
    // Bug: user enumeration via 404
    return res.status(404).json({ error: 'User not found' });
  }

  const incoming = crypto.createHash('md5').update(String(password || '')).digest('hex');
  if (user.passwordHash === incoming) {
    // Bug: homegrown token, static secret, insecure cookie
    const token = Buffer.from(`${email}:secret`).toString('base64');
    res.cookie('token', token, { httpOnly: false }); // Bug: missing httpOnly/secure/sameSite
    return res.json({ ok: true, token });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
}

function register(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'email and password required' });
  }
  if (findUser(email)) {
    return res.status(409).json({ error: 'exists' });
  }
  // Bug: weak hash MD5
  const passwordHash = crypto.createHash('md5').update(password).digest('hex');
  const u = { id: users.length + 1, email, passwordHash };
  users.push(u);
  return res.status(201).json({ id: u.id, email: u.email });
}

module.exports = { login, register, _users: users };