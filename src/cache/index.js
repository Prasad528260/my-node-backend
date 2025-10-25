import { createClient } from "redis";
import { redis } from "../../config.js";

const rediUrl = redis.password
  ? `redis://:${redis.password}@${redis.host}:${redis.port}`
  : `redis://${redis.host}:${redis.port}`;


const client = createClient({
    url: rediUrl
})

client.on("connect", () => {
    console.log("Redis Client Connected")
})

client.on("ready", () => {
    console.log("Redis Client Ready")
})

client.on("end", () => {
    console.log("Redis Client Disconnected")
})

client.on("reconnecting", () => {
    console.log("Redis Client Reconnecting")
})

client.on("error", (err) => {
    console.log("Redis Client Error", err)
})

export async function connectRedis() {
    try {
        await client.connect();
    } catch (error) {
        console.log("Redis Connection Error, Retrying in 5 seconds", error)
        setTimeout(connectRedis, 5000);
    }
}

// connectRedis();
process.on("SIGINT", async () => {
    await client.quit();
    process.exit(0);
});
export default client;