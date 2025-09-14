const Redis = require("ioredis");

const redis = new Redis();

async function ioRedisDemo() {
    try {
        await redis.set("key", "value");
        const result = await redis.get("key");
        console.log(result);
    } catch (error) {
        console.error("Error:", error);
    } finally {
        redis.quit();
    }
}

ioRedisDemo();