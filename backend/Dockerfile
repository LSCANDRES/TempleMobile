# ═══════════════════════════════════════
# Etapa de desarrollo
# ═══════════════════════════════════════
FROM node:22-alpine

WORKDIR /app

# Copiar archivos de dependencias
COPY package.json package-lock.json* ./

# Instalar dependencias
RUN npm install

# Copiar archivos de Prisma
COPY prisma ./prisma

# Generar cliente de Prisma
RUN npx prisma generate

# Copiar el resto del código
COPY . .

# Exponer puerto
EXPOSE 3001

# Comando para desarrollo con hot-reload
CMD ["sh", "-c", "npx prisma migrate deploy && npm run dev"]
