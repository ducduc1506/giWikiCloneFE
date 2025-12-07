# Sử dụng image Node.js làm base
FROM node:18

# Cài đặt thư mục làm việc trong container
WORKDIR /app

# Sao chép package.json và package-lock.json vào container
COPY package*.json ./

# Cài đặt các dependencies
RUN npm install

# Sao chép toàn bộ mã nguồn vào container
COPY . .

# ✅ Fix: thêm biến môi trường để shim `crypto.getRandomValues`
ENV NODE_OPTIONS=--experimental-global-webcrypto

# Build ứng dụng React
RUN npm run build

# Mở cổng 5173 cho ứng dụng React
EXPOSE 5173

# Chạy ứng dụng React
CMD ["npm", "run", "dev"]
