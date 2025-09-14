const redis = require('redis');

const client = redis.createClient({
    host: 'localhost',
    port: 6379
});

// event listener
client.on('error', (error) => {
    console.error('Redis client error occurred:', error);
});

async function testAdditionalFeatures() {
    try {
        await client.connect();

        // const subscriber = client.duplicate(); // create a new client -> shares the same connection
        // await subscriber.connect(); // connect to redis server for the subscriber

        // await subscriber.subscribe('dummy-channel', (message, channel) => {
        //     console.log(`Received message from ${channel}: ${message}`);
        // })

        // publish message to the dummy-channel
        // await client.publish('dummy-channel', 'Hello from Redis Pub/Sub!');
        // await client.publish('dummy-channel', 'Another message from Redis Pub/Sub!');

        // await new Promise((resolve)=>setTimeout(resolve, 1000)); 

        // await subscriber.unsubscribe('dummy-channel');

        // await subscriber.quit(); // close the subscriber connection


        // pipelining & transactions
        // const multi = client.multi(); // start a transaction

        // multi.set('key-transaction1', 'value1');
        // multi.set('key-transaction2', 'value2');
        // multi.get('key-transaction1');
        // multi.get('key-transaction2');

        // const results = await multi.exec(); // execute the transaction

        // console.log('Transaction Results:', results);


        // const pipeline = client.multi(); // start a pipeline

        // pipeline.set('key-pipeline1', 'value1');
        // pipeline.set('key-pipeline2', 'value2');
        // pipeline.get('key-pipeline1');
        // pipeline.get('key-pipeline2');

        // const pipelineResults = await pipeline.exec(); // execute the pipeline

        // console.log('Pipeline Results:', pipelineResults);


        // batch data operations
        // const pipelineOne = client.multi();

        // for(let i=1; i<=1000; i++) {
        //     pipelineOne.set(`user:${i}:action`, `action${i}`);
        // }

        // await pipelineOne.exec();

        // const dummyExample = client.multi();

        // dummyExample.decrBy("account:1234:balance", 100);
        // dummyExample.incrBy("account:0000:balance", 100);

        // const dummyResults = await dummyExample.exec();

        // console.log('Dummy Transaction Results:', dummyResults);


        console.time("Without pipeline");
        for(let i=1; i<=1000; i++) {
            await client.set(`user:${i}`, `user_value${i}`);
        }

        console.timeEnd("Without pipeline");

        console.time("With pipeline");

        const bigPipeline = client.multi();
        for(let i=1; i<=1000; i++) {
            bigPipeline.set(`user_pipeline_key:${i}`, `user_pipeline_value${i}`);
        }

        await bigPipeline.exec();
        console.timeEnd("With pipeline");

    } catch (error) {
        console.error('Error in additional features:', error);
    } finally {
        await client.quit();
    }
}

testAdditionalFeatures();


