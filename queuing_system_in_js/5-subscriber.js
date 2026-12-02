import redis from 'redis';

const client = redis.createClient();
const channel = 'holberton school channel';

client.on('error', (err) => {
  console.log(`Redis client not connected to the server: ${err}`);
});

client.on('connect', () => {
  console.log('Redis client connected to the server');
});

client.subscribe(channel);

client.on('message', (receivedChannel, message) => {
  if (receivedChannel !== channel) {
    return;
  }
  console.log(message);
  if (message === 'KILL_SERVER') {
    client.unsubscribe(channel);
    client.quit();
  }
});
