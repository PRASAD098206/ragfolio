FROM python:3.11-slim

# Install Node.js for building frontend
RUN apt-get update && apt-get install -y curl
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
RUN apt-get install -y nodejs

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

# Build RAG Vector Store
RUN rm -rf rag/chroma_db
RUN mkdir -p rag/chroma_db
RUN python rag/create-embeddings.py

# Expose port
EXPOSE 8080

# Start server
WORKDIR /app/backend
CMD ["python", "main.py"]
