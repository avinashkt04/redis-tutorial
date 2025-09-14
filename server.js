const redis = require('redis');

const client = redis.createClient({
    host: 'localhost',
    port: 6379
});

// event listener
client.on('error', (error) => {
    console.error('Redis client error occurred:', error);
});

async function testRedisConnection() {
    try {
        await client.connect();
        console.log('Connected to Redis server successfully.');

        await client.set("name", "Avinash");

        const extractValue = await client.get("name");
        console.log('Extracted Value:', extractValue);

        const deleteCount = await client.del("name");
        console.log('Number of keys deleted:', deleteCount);

        const extractUpdatedValue = await client.get("name");
        console.log('Value after deletion (should be null):', extractUpdatedValue);

        await client.set("count", "100");

        const incrementCount = await client.incr("count");
        console.log('Incremented Count:', incrementCount);

        const decrementCount = await client.decr("count");
        console.log('Decremented Count:', decrementCount);
    } catch (error) {
        console.error('Error connecting to Redis server:', error);
    } finally {
        await client.quit();
    }
}

testRedisConnection();