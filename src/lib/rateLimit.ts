import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Redis connection using .env variables
const redis = Redis.fromEnv();

// Login protection:
// Maximum 5 login attempts every 10 minutes
export const loginRateLimit = new Ratelimit({
    redis,

    limiter: Ratelimit.slidingWindow(
        5,
        "10 m"
    ),

    analytics: true,
});