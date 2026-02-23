######################## 1️⃣ dependencies ########################
FROM node:22-alpine AS deps
WORKDIR /app

# Install dependencies first (including dev dependencies)
COPY package.json package-lock.json* ./
RUN npm ci

######################## 2️⃣ builder ##############################
FROM node:22-alpine AS builder
WORKDIR /app

# Copy all files including node_modules
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate the .next/ directory
RUN npm run build

######################## 3️⃣ runner (production) ##################
FROM node:22-alpine AS runner
WORKDIR /app

# ---- security hardening ----
RUN addgroup -g 1001 -S nodejs \
 && adduser  -u 1001 -S nextjs -G nodejs
USER nextjs

ENV NODE_ENV=production
ENV PORT=8080

# Expose the port that Azure App Service expects
EXPOSE 8080

# Copy *only* what the runtime needs
COPY --from=builder /app/public       ./public
COPY --from=builder /app/.next        ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.js ./next.config.js

# The built‑in server
CMD ["npm", "start"]
