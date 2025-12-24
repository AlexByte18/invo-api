import { PRODUCTS } from './../../../tests/products';
import request from 'supertest';
import { testServer } from '../../../tests/test-server';
import { prisma } from '../../data/postgres';

describe('Products routes testing', () => {

  beforeAll(async() => {
    await testServer.start();
  });

  afterAll(() => {
    testServer.close();
  });

  beforeEach(async() => {
    await prisma.product.deleteMany();
  });

  test('should return products api/products', async() => {
    await prisma.product.createMany({
      data: PRODUCTS
    });

    const response = await request( testServer.app )
    .get('/api/products')
    .expect(200);

    expect(response.body.length).toBe(PRODUCTS.length);
  });

  test('should return a product api/products/:id', async() => {
    const product = PRODUCTS[0];
    const createdProduct = await prisma.product.create({ data: product });

    const response = await request( testServer.app )
    .get(`/api/products/${createdProduct.id}`)
    .expect(200);

    expect(response.body).toEqual(createdProduct)
  });
})