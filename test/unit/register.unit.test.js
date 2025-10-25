import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../../server.js";
import { tokenInfo } from "../../config.js";
import userModelMock from "../../src/models/__mocks__/userModel.js";
import roleModelMock from "../../src/models/__mocks__/roleModel.js";
import { RoleCode } from "../../src/models/roleModel.js";
vi.mock('../../src/models/userModel.js',()=>({
    
}))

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
        const mockId = new mongoose.Types.ObjectId()
        roleModelMock.findOne.mockResolvedValue({
            _id: mockId,
            code: RoleCode.USER,
            status: true
        })
        userModelMock.create.mockResolvedValue({
        _id:mockId,
        name: userPayload.name,
        email: userPayload.email,
        })
        keyStoreModelMock.create.mockResolvedValue({
            _id : mockId,
            client:mockId,
            primaryKey: expect.any(String),
            secondaryKey: expect.any(String),
        })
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
   
})










