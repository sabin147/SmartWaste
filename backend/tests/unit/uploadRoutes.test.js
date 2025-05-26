const request = require('supertest');
const app = require('../../app');
const fs = require('fs');
const path = require('path');

describe('Upload Routes', () => {
    it('should upload a valid image', async () => {
        const res = await request(app)
            .post('/api/upload')
            .attach('image', path.join(__dirname, '../test-files/image.png'));

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('success', true);
        expect(res.body).toHaveProperty('classification');
    });

    it('should reject invalid file types', async () => {
        const res = await request(app)
            .post('/api/upload')
            .attach('image', path.join(__dirname, '../test-files/invalid.txt'));

        expect(res.statusCode).toEqual(400);
    });
});