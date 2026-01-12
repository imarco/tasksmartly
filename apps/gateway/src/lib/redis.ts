import Redis from 'ioredis';

let redis: Redis | null = null;

export function getRedisClient(): Redis {
  if (!redis) {
    redis = new Redis(process.env.REDIS_URL ?? 'redis://localhost:6379', {
      maxRetriesPerRequest: 3,
      lazyConnect: true,
    });

    redis.on('error', (error) => {
      console.error('Redis connection error:', error);
    });

    redis.on('connect', () => {
      console.log('Redis connected');
    });
  }

  return redis;
}

// Redis Streams helpers for message queue
export async function publishToStream(
  streamKey: string,
  message: Record<string, string>
): Promise<string> {
  const client = getRedisClient();
  const entries = Object.entries(message).flat();
  return client.xadd(streamKey, '*', ...entries);
}

export async function consumeFromStream(
  streamKey: string,
  groupName: string,
  consumerName: string,
  count = 10
): Promise<Array<{ id: string; fields: Record<string, string> }>> {
  const client = getRedisClient();

  try {
    // Create consumer group if it doesn't exist
    await client.xgroup('CREATE', streamKey, groupName, '0', 'MKSTREAM').catch(() => {
      // Group already exists
    });

    const results = await client.xreadgroup(
      'GROUP',
      groupName,
      consumerName,
      'COUNT',
      count,
      'STREAMS',
      streamKey,
      '>'
    );

    if (!results) return [];

    return results.flatMap(([, messages]) =>
      messages.map(([id, fields]) => ({
        id,
        fields: Object.fromEntries(
          fields.reduce((acc: [string, string][], field, index) => {
            if (index % 2 === 0) {
              acc.push([field, fields[index + 1]!]);
            }
            return acc;
          }, [])
        ),
      }))
    );
  } catch (error) {
    console.error('Error consuming from stream:', error);
    return [];
  }
}

export async function acknowledgeMessage(
  streamKey: string,
  groupName: string,
  messageId: string
): Promise<number> {
  const client = getRedisClient();
  return client.xack(streamKey, groupName, messageId);
}
