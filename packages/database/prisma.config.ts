import { defineConfig } from '@prisma/config';
import { config } from 'dotenv';

// Cargamos las variables de tu archivo .env
config();

export default defineConfig({
  datasource: {
    // Usamos la URL directa para que Prisma pueda alterar las tablas
    url: process.env.DIRECT_URL,
  },
});
