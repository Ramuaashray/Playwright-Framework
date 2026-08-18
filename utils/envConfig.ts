
import dotenv from 'dotenv';

// Load .env file and override existing environment variables
dotenv.config({ override: true });

export const BASE_URL = process.env.BASE_URL ?? ''
export const LOGIN_URL = process.env.LOGIN_URL ?? ''
export const USERNAME = process.env.USERNAME ?? ''
export const PASSWORD = process.env.PASSWORD ?? ''  