import {vi} from 'vitest'
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import roleModel from "../src/models/roleModel.js";
// import app from "../server.js";
import {beforeAll,afterAll,beforeEach} from "vitest"


let mongoServer;
const TEST_TIMEOUT = 30000; 
beforeAll(async()=>{
    console.error = vi.fn()
    console.log = vi.fn()
    console.warn = vi.fn()
    console.info = vi.fn()
    mongoServer = await MongoMemoryServer.create()
    const mongoUri = mongoServer.getUri()
    await mongoose.connect(mongoUri)
    await roleModel.create({
        code: "USER",
        status: true
    })
})
beforeEach(async()=>{
    const collections = await mongoose.connection.db.collections()
    if(!collections){
       return 
    }
   for(const collection of collections){
    await collection.deleteMany({})
   }
   await roleModel.create({
    code: "USER",
    status: true
})
})

afterAll(async()=>{
    await mongoose.connection.close();
    await mongoServer.stop();
})