import { kafka } from "./client.js";

async function init(){
    const admin = kafka.admin();
    console.log("Connecting to Kafka Admin...");
    await admin.connect();
    console.log("Connected.");

    console.log("Creating topics...");
    await admin.createTopics({
        topics: [
            {
                topic: "rider-updates",
                numPartitions: 2
            }
        ]
    })
    console.log("Topics created.");

    await admin.disconnect();
    console.log("Disconnected from Kafka Admin.");
}

init()