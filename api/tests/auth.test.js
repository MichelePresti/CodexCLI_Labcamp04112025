const request = require('supertest');
const app = require('../src/server');

describe('auth basic flow', () => {
  it('logs in with default user', async () => {
    const res = await request(app)
      .post('/login')
      .send({ email: 'user@example.com', password: 'password' });

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.token).toBeDefined();
  });

  it('rejects invalid credentials', async () => {
    const res = await request(app)
      .post('/login')
      .send({ email: 'user@example.com', password: 'wrong' });

    expect(res.status).toBe(401);
  });
});