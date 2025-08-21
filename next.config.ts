import type { NextConfig } from "next";
import path from 'path';
import dotenv from 'dotenv'

// import { loadEnvConfig } from '@next/env'

// 指定你的 envs 資料夾路徑
// const projectDir = path.resolve(process.cwd(), 'envs');
// loadEnvConfig(projectDir)

const ENV = process.env.APP_ENV || 'development';
dotenv.config({ path: path.resolve(__dirname, 'envs', `.env.${ENV}`) });

const nextConfig: NextConfig = {

  /* config options here */
  output: "standalone",
  basePath: '/client',
  compress: true,
  async rewrites() {
    return [
      {
        source: '/Actuator/Health',
        destination: 'http://localhost:3000/client/api/healthy',
        basePath: false,
      },
    
    ];
  },
};

export default nextConfig;
