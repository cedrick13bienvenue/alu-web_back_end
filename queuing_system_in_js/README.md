# Queuing System in JS

## Description
A tour of Redis from Node.js: running a Redis server, basic and hash
operations with the `redis` client using callbacks and `promisify`,
publish/subscribe between two processes, background jobs with Kue (creating,
processing, tracking progress and failures, and testing with `testMode`), and
an Express app that keeps product reservations in Redis.

## Resources
- [Redis quick start](https://redis.io/docs/latest/get-started/)
- [Redis client interface](https://redis.io/docs/latest/develop/connect/cli/)
- [Redis client for Node JS](https://github.com/redis/node-redis)
- [Kue](https://github.com/Automattic/kue)

## Learning Objectives
By the end of this project, you should be able to explain, without Google:
- How to run a Redis server on your machine
- How to run simple operations with the Redis client
- How to use a Redis client with Node JS for basic operations
- How to store hash values in Redis
- How to deal with async operations with Redis
- How to use Kue as a queue system
- How to build a basic Express app interacting with a Redis server
- How to build a basic Express app interacting with a Redis server and queue

## Requirements
- Ubuntu 18.04, Node 12.x, and Redis 5.0.7
- All files end with a new line
- Code uses the `.js` extension

## Setup
Build and start Redis:
```
wget http://download.redis.io/releases/redis-5.0.7.tar.gz
tar xzf redis-5.0.7.tar.gz
cd redis-5.0.7
make
src/redis-server &
src/redis-cli ping
```

Install the project dependencies:
```
npm install
```

`dump.rdb` is a Redis snapshot where `Holberton` is set to `School`. Start
`redis-server` from this folder to load it:
```
$ src/redis-cli get Holberton
"School"
```

## Tasks
| File | Description |
| --- | --- |
| `dump.rdb` | Redis snapshot with `Holberton` set to `School` |
| `0-redis_client.js` | Connects to Redis and logs whether the connection worked |
| `1-redis_op.js` | `setNewSchool` and `displaySchoolValue` with callbacks |
| `2-redis_op_async.js` | Same operations with `promisify` and `async`/`await` |
| `4-redis_advanced_op.js` | Stores the `HolbertonSchools` hash with `hset` and reads it with `hgetall` |
| `5-subscriber.js` | Subscribes to `holberton school channel` and quits on `KILL_SERVER` |
| `5-publisher.js` | Publishes timed messages to `holberton school channel` |
| `6-job_creator.js` | Creates one job in the `push_notification_code` queue |
| `6-job_processor.js` | Processes `push_notification_code` jobs with `sendNotification` |
| `7-job_creator.js` | Queues a list of jobs in `push_notification_code_2` and logs progress, completion, and failure |
| `7-job_processor.js` | Processes two jobs at a time and fails blacklisted numbers |
| `8-job.js` | `createPushNotificationsJobs(jobs, queue)` for `push_notification_code_3` |
| `8-job.test.js` | Mocha tests for `createPushNotificationsJobs` using Kue `testMode` |
| `9-stock.js` | Express server on port 1245 that lists products and reserves stock in Redis |

## Usage
```
npm run dev 0-redis_client.js
npm run dev 5-subscriber.js     # terminal 1
npm run dev 5-publisher.js      # terminal 2
npm run dev 7-job_creator.js    # terminal 1
npm run dev 7-job_processor.js  # terminal 2
npm test 8-job.test.js
npm run dev 9-stock.js
curl localhost:1245/list_products/1
curl localhost:1245/reserve_product/1
```
