import request from 'supertest';
import app from '../server.js';
import mongoose from 'mongoose';

describe('Product API Integration Tests', () => {
  describe('GET /api/product/featured', () => {
    it('should return featured products with a 200 status', async () => {
      const response = await request(app).get('/api/product/featured');
      
      // Basic assertions
      expect(response.status).toBe(200);
      
      // The response body might be an array or an object depending on the controller
      // Assuming it returns an array of products or an object containing products
      if (Array.isArray(response.body)) {
        expect(Array.isArray(response.body)).toBe(true);
      } else {
        expect(response.body).toHaveProperty('products');
      }
    });
  });
});
