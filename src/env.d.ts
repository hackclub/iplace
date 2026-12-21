declare namespace NodeJS {
  interface ProcessEnv {
    DATABASE_URL: string;
    HACKATIME_ADMIN_KEY: string;
    HCA_CLIENT_ID: string;
    HCA_CLIENT_SECRET: string;
    PUBLIC_BASE_URL: string;
  }
}
