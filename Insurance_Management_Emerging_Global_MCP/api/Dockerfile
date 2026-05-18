FROM python:3.11-slim

WORKDIR /app

# Install system dependencies (optional, but good for some compiles)
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Install python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application files
COPY . .

# Set default environment variables
ENV MCP_TRANSPORT=sse
ENV PORT=8000

# Expose port
EXPOSE 8000

# Command to run the MCP server
CMD ["python", "mcp_server.py"]
