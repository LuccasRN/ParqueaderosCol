const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

const JWT_SECRET = 'autos-colombia-secret';

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ where: { username, status: 'activo' } });
    if (!user) return res.status(401).json({ message: 'Usuario o contraseña inválidos' });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Usuario o contraseña inválidos' });

    const token = jwt.sign(
      { id: user.id, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en login' });
  }
};

exports.authMiddleware = (roles = []) => {
  return (req, res, next) => {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ message: 'No autenticado' });

    const token = header.replace('Bearer ', '');
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      if (roles.length && !roles.includes(payload.role)) {
        return res.status(403).json({ message: 'Sin permisos' });
      }
      req.user = payload;
      next();
    } catch (err) {
      return res.status(401).json({ message: 'Token inválido' });
    }
  };
};
