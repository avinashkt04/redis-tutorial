const redis = require('redis');

const client = redis.createClient({
    host: 'localhost',
    port: 6379
});

// event listener
client.on('error', (error) => {
    console.error('Redis client error occurred:', error);
});

async function redisDataStructures() {
    try {
        await client.connect();

        // Strings -> SET, GET, MSET, MGET

        // await client.set("user:name", "Avinash Thakur");
        // const name = await client.get("user:name");
        // console.log('User Name:', name);

        // await client.mSet({ "user:email": "avinash@example.com", "user:age": "22", "user:country": "India" });
        // const [email, age, country] = await client.mGet(["user:email", "user:age", "user:country"]);
        // console.log('User Details:', { email, age, country });


        // lists -> LPUSH, RPUSH, LPOP, RPOP, LRANGE
        // await client.lPush('notes', ['note 1', 'note 2', 'note 3']);
        // const extractAllNotes = await client.lRange('notes', 0, -1);
        // console.log('All Notes:', extractAllNotes);

        // const firstNote = await client.lPop('notes');
        // console.log('First Note (LPOP):', firstNote);

        // const remainingNotes = await client.lRange('notes', 0, -1);
        // console.log('Remaining Notes after LPOP:', remainingNotes);


        // sets -> SADD, SMEMBERS, SISMEMBER, SREM
        // await client.sAdd('user:nickName', ['john', 'varun', 'xyz']);
        // const allNickNames = await client.sMembers('user:nickName');
        // console.log('All Nick Names:', allNickNames);

        // const isVarunIsOneOfUserNickName = await client.sIsMember('user:nickName', 'varun');
        // console.log('Is "varun" one of the nick names?:', isVarunIsOneOfUserNickName);

        // await client.sRem('user:nickName', 'xyz');
        // const updatedNickNames = await client.sMembers('user:nickName');
        // console.log('Updated Nick Names after removing "xyz":', updatedNickNames);


        // sorted sets -> ZADD, ZRANGE, ZSCORE, ZREM
        // await client.zAdd('leaderboard', [
        //     { score: 1500, value: 'Alice' },
        //     { score: 2000, value: 'Bob' },
        //     { score: 1800, value: 'Charlie' }
        // ]);
        // const topPlayers = await client.zRange('leaderboard', 0, -1);
        // console.log('Top Players in Leaderboard:', topPlayers);

        // const topPlayersWithScores = await client.zRangeWithScores('leaderboard', 0, -1);
        // console.log('Top Players with Scores:', topPlayersWithScores);

        // const bobRank = await client.zRank('leaderboard', 'Bob');
        // console.log("Bob's Rank:", bobRank);


        // hashes -> HSET, HGET, HGETALL, HDEL
        await client.hSet('product:1', {
            name: 'Product 1',
            description: 'This is product 1',
            rating: '4.5'
        });

        const getProductRating = await client.hGet('product:1', 'rating');
        console.log('Product 1 Rating:', getProductRating);

        const getProductDetails = await client.hGetAll('product:1');
        console.log('Product 1 Details:', getProductDetails);

        await client.hDel('product:1', 'rating');

        const updatedProductDetails = await client.hGetAll('product:1');
        console.log('Updated Product 1 Details after deleting rating:', updatedProductDetails);
    } catch (error) {
        console.error('Error with Redis data structures:', error);
    } finally {
        await client.quit();
    }
}

redisDataStructures();