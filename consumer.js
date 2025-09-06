import {kafka} from './client.js';

const group = process.argv[2] || "rider-group";

async function init(){
    const consumer = kafka.consumer({ groupId: group });
    console.log("Connecting to Kafka Consumer...");
    await consumer.connect();
    console.log("Connected.");

    await consumer.subscribe({ topic: "rider-updates", fromBeginning: true });

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.log(`Received message: ${message.value.toString()} on partition ${partition} of topic ${topic}`);
        }
    });
}

init();