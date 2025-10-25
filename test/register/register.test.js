import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import app from "../../server.js";
import roleModel from "../../src/models/roleModel.js";
import { tokenInfo } from "../../config.js";

// Increase test timeout for MongoDB download
const TEST_TIMEOUT = 30000; // 30 seconds




describe('Test the register functionality',()=>{
          // * AAA - pattern "Arrange - Act - Assert"
        //  ? Arrange
        const endpoint = '/api/users/register'
        const userPayload = {
            name: 'John Doe',
            email: 'john@example.com',
            password: '123456'
        }
    it('should register user', async () => {
        //  ? Act
        const response = await request(app)
            .post(endpoint)
            .send(userPayload)
            .timeout(TEST_TIMEOUT);
            
        //  ? Assert
        expect(response.statusCode).toBe(201);
        expect(response.body).toMatchObject({
            name: 'John Doe',
            email: 'john@example.com',
        });
        expect(response.body._id).toBeDefined();
    }, TEST_TIMEOUT);
    it('returns 400 with invalid email', async () => {
        const response = await request(app)
            .post(endpoint)
            .send({
                name: 'John Doe',
                email: 'fhfndhcdnks',
                password: '123456'
            })
            .timeout(TEST_TIMEOUT);
            
        //  ? Assert
        expect(response.statusCode).toBe(400);
        // expect(response.body).not.toBeDefined();
    }, TEST_TIMEOUT);

    it('returns 400 with invalid email and password',async()=>{
        return request(app)
            .post(endpoint)
            .send({}).expect(400)
            .timeout(TEST_TIMEOUT);
    })
    it('disables duplicate email',async()=>{
        await request(app)
            .post(endpoint)
            .send(userPayload).expect(201)
            .timeout(TEST_TIMEOUT);
            await request(app)
                .post(endpoint)
                .send(userPayload).expect(400)
                .timeout(TEST_TIMEOUT);
    })
    it('should set access token and refresh token cookies',async()=>{
        const response = await request(app)
            .post(endpoint)
            .send(userPayload)
            .expect(201)
            .timeout(TEST_TIMEOUT);
       const cookies = Array.isArray(response.headers['set-cookie']) ? response.headers['set-cookie'] : [];
       expect(cookies.some(cookie => cookie.startsWith('accessToken='))).toBe(true);
       expect(cookies.some(cookie => cookie.startsWith('refreshToken='))).toBe(true);
    })
    it('generated access token and refresh token should be valid',async()=>{
        const response = await request(app)
            .post(endpoint)
            .send(userPayload)
            .expect(201)
            .timeout(TEST_TIMEOUT);
       const cookies = Array.isArray(response.headers['set-cookie']) ? response.headers['set-cookie'] : [];
       const accessTokenCookie = cookies.find(cookie => cookie.startsWith('accessToken='));
       const refreshTokenCookie = cookies.find(cookie => cookie.startsWith('refreshToken='));
       expect(accessTokenCookie).toBeDefined();
       expect(refreshTokenCookie).toBeDefined();

       const accessToken = accessTokenCookie.split(';')[0].split('=')[1];
       const refreshToken = refreshTokenCookie.split(';')[0].split('=')[1];
       
       const decodedAccessToken = jwt.decode(accessToken);
       const decodedRefreshToken = jwt.decode(refreshToken);

       expect(decodedAccessToken.iss).toBe(tokenInfo.issuer);
       expect(decodedRefreshToken.iss).toBe(tokenInfo.issuer);
       expect(decodedAccessToken.sub).toBeDefined();
       expect(decodedRefreshToken.sub).toBeDefined();
       expect(decodedAccessToken.aud).toBe(tokenInfo.audience);
       expect(decodedRefreshToken.aud).toBe(tokenInfo.audience);


    })
})










