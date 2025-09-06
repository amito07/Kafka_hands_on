# Kafka Rider Updates Application

A Node.js application demonstrating Apache Kafka messaging with producer-consumer pattern for real-time rider location updates.

## 📋 Overview

This application simulates a ride-sharing service where riders send location updates through Kafka. It includes:
- **Producer**: Sends rider location updates to Kafka topics
- **Consumer**: Receives and processes location updates
- **Admin**: Manages Kafka topics and configurations
- **Docker**: Containerized Kafka broker using KRaft mode

## 🏗️ Architecture

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Producer  │───▶│    Kafka    │───▶│  Consumer   │
│ (rider.js)  │    │   Broker    │    │(consumer.js)│
└─────────────┘    └─────────────┘    └─────────────┘
                           │
                    ┌─────────────┐
                    │    Admin    │
                    │ (admin.js)  │
                    └─────────────┘
```

## 🚀 Features

- **Real-time messaging**: Instant rider location updates via Kafka
- **Partitioned topics**: Messages distributed based on location (North/South)
- **Consumer groups**: Multiple consumers can process messages independently
- **Docker integration**: Easy setup with containerized Kafka
- **KRaft mode**: Modern Kafka without Zookeeper dependency

## 📦 Installation

### Prerequisites
- Node.js (v14+)
- Docker & Docker Compose
- Git

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd kakfa-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start Kafka with Docker**
   ```bash
   docker-compose up -d
   ```

4. **Create Kafka topics**
   ```bash
   node admin.js
   ```

## 🎯 Usage

### Starting the Consumer
```bash
node consumer.js [group-name]
```
Example:
```bash
node consumer.js rider-group-1
```

### Starting the Producer
```bash
node producer.js
```

### Sending Messages
Once the producer is running, enter rider updates in the format:
```
<rider-name> <location>
```

Examples:
```
john north
alice south
bob north
```

**Location Partitioning:**
- `north` → Partition 0
- `south` → Partition 1

## 📁 Project Structure

```
kakfa-app/
├── admin.js           # Topic management and Kafka admin operations
├── client.js          # Kafka client configuration
├── consumer.js        # Message consumer implementation
├── producer.js        # Message producer with interactive input
├── docker-compose.yml # Kafka broker containerization
├── package.json       # Node.js dependencies and scripts
├── data/             # Kafka data directory (auto-generated)
└── README.md         # This file
```

## 🔧 Configuration

### Kafka Settings
- **Broker**: `localhost:9092`
- **Client ID**: `my-app`
- **Topic**: `rider-updates`
- **Partitions**: 2 (North/South)
- **Replication Factor**: 1 (single-node setup)

### Docker Configuration
- **Image**: `confluentinc/cp-kafka:latest`
- **Mode**: KRaft (no Zookeeper required)
- **Port**: `9092`
- **Data persistence**: `./data` volume mount

## 🛠️ Development

### Running Multiple Consumers
You can run multiple consumers with different group IDs:
```bash
# Terminal 1
node consumer.js group-1

# Terminal 2
node consumer.js group-2
```

### Monitoring
Check Docker logs for Kafka broker status:
```bash
docker-compose logs -f kafka
```

### Cleanup
Stop and remove containers:
```bash
docker-compose down -v
```

## 📚 Dependencies

- **kafkajs**: ^2.2.4 - Modern Apache Kafka client for Node.js
- **Docker**: Containerized Kafka broker

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 🔗 Related Resources

- [Apache Kafka Documentation](https://kafka.apache.org/documentation/)
- [KafkaJS Documentation](https://kafka.js.org/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)

## 🐛 Troubleshooting

### Common Issues

1. **Connection refused to localhost:9092**
   - Ensure Kafka container is running: `docker-compose ps`
   - Check container logs: `docker-compose logs kafka`

2. **Topic doesn't exist**
   - Run admin script: `node admin.js`
   - Verify topic creation in logs

3. **Consumer not receiving messages**
   - Check if producer is connected
   - Verify consumer group configuration
   - Ensure topic has messages

### Debug Commands
```bash
# Check Kafka container status
docker-compose ps

# View Kafka logs
docker-compose logs kafka

# List topics (requires Kafka tools)
docker exec kafka kafka-topics --bootstrap-server localhost:9092 --list
```
