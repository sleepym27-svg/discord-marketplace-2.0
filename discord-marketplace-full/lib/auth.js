
import cookie from 'cookie';
import jwt from 'jsonwebtoken';

export function getUserFromReq(req) {
  try {
    const cookies = cookie.parse(req.headers.cookie || '');
    const token = cookies.token;
    if (!token) return null;
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (e) { return null; }
}
