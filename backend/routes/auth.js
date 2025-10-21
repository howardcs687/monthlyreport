import express from 'express';
const router = express.Router();

// Admin Login (Placeholder)
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (email === 'ramoshowardkingsley58@gmail.com' && password === 'rmsHoward') {
    return res.json({ message: 'Login successful', role: 'ADMIN' });
  }
  return res.status(401).json({ message: 'Invalid credentials' });
});

export default router;
