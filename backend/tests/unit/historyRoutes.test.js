const request = require('supertest');
const app = require('../../app');
const db = require('../../db');

describe('History Routes', () => {
    beforeAll(() => {
        // Setup test database
        db.run('DELETE FROM waste_items');
        db.run(
            'INSERT INTO waste_items (image_path, classification_result, confidence, category) VALUES (?, ?, ?, ?)',
            ['test1.jpg', 'plastic bottle', 0.95, 'plastic']
        );
    });

    it('should fetch history items', async () => {
        const res = await request(app).get('/api/history');
        expect(res.statusCode).toEqual(200);
        expect(res.body.length).toBeGreaterThan(0);
        expect(res.body[0]).toHaveProperty('category');
    });
});