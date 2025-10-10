const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

let app, mongod;

beforeAll(async () => {
  // spin up in-memory Mongo and set env before requiring app
  mongod = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongod.getUri();
  process.env.SESSION_SECRET = 'testsecret';
  process.env.PASSWORD_PEPPER = 'testpepper';
  process.env.FRONTEND_ORIGIN = 'https://localhost:5173';
  process.env.NODE_ENV = 'test';

  app = require('../src/app');
});

afterAll(async () => {
  await mongoose.connection.close();
  if (mongod) await mongod.stop();
});

test('GET /api/health returns ok:true', async () => {
  const res = await request(app).get('/api/health');
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual({ ok: true });
});

test('Register → Login → Me flow', async () => {
  const agent = request.agent(app);

  const reg = await agent.post('/api/auth/register').send({
    fullName: 'Jane Doe',
    username: 'jane.test',
    idNumber: '9001011234567',
    accountNumber: '12345678',
    password: 'Password1!'
  });
  expect(reg.statusCode).toBe(201);

  const login = await agent.post('/api/auth/login').send({
    username: 'jane.test',
    accountNumber: '12345678',
    password: 'Password1!'
  });
  expect(login.statusCode).toBe(200);

  const me = await agent.get('/api/auth/me');
  expect(me.statusCode).toBe(200);
  expect(me.body.userId).toBeDefined();
});

test('Payments reject invalid amount (one decimal)', async () => {
  const agent = request.agent(app);

  await agent.post('/api/auth/register').send({
    fullName: 'John T',
    username: 'john.test',
    idNumber: '9001011234567',
    accountNumber: '87654321',
    password: 'Password1!'
  });
  await agent.post('/api/auth/login').send({
    username: 'john.test',
    accountNumber: '87654321',
    password: 'Password1!'
  });

  const bad = await agent.post('/api/payments').send({
    amount: '12.3',              // invalid format per allow-list
    currency: 'USD',
    provider: 'SWIFT',
    payeeAccount: '87654321',
    payeeSwiftCode: 'ABSAZAJJ'
  });
  expect(bad.statusCode).toBe(400);
});
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
