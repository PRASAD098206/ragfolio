FROM python:3.11-slim

# Install Node.js for building frontend
RUN apt-get update && apt-get install -y curl && \
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \
    apt-get install -y nodejs && \
    apt-get clean && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy the entire project
COPY . /app

# Build Frontend
WORKDIR /app/frontend
RUN npm install
RUN npm run build

# Install Backend Dependencies
WORKDIR /app
RUN pip install --no-cache-dir -r requirements.txt

# Build RAG Vector Store (uses input-data files already in the image)
RUN rm -rf rag/chroma_db && mkdir -p rag/chroma_db
RUN python rag/create-embeddings.py

# Expose port (Cloud Run uses PORT env var, defaults to 8080)
EXPOSE 8080

# Start server using uvicorn directly so PORT env var is respected
WORKDIR /app/backend
CMD uvicorn main:app --host 0.0.0.0 --port ${PORT:-8080}
