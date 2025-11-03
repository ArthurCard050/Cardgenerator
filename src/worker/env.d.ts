declare global {
  interface Env {
    DB: D1Database;
    R2_BUCKET: R2Bucket;
    UNSPLASH_ACCESS_KEY: string;
    MOCHA_USERS_SERVICE_API_KEY: string;
    MOCHA_USERS_SERVICE_API_URL: string;
  }
}

export {};
