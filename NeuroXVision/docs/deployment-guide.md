# NeuroXVision Deployment Guide

This guide covers deploying the NeuroXVision platform in various environments including local development, staging, and production.

## Deployment Architecture

```mermaid
graph TD
    A[Client Browser] --> B[Reverse Proxy/Nginx]
    B --> C[Frontend Static Files]
    B --> D[Backend API]
    D --> E[TensorFlow Model]
    D --> F[Database - Future]
```

## Local Development Deployment

See the [Setup Guide](setup-guide.md) for detailed local development setup instructions.

## Windows Deployment

### Prerequisites
- Windows 10/11
- Python 3.8+
- Node.js 16+
- PowerShell or Command Prompt

### Step-by-Step Deployment

1. **Install Python and Node.js**
   - Download and install Python from python.org
   - Download and install Node.js from nodejs.org

2. **Clone or Copy the Project**
   ```cmd
   git clone <repository-url>
   cd NeuroXVision
   ```

3. **Backend Setup**
   ```cmd
   cd backend
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   ```

4. **Frontend Setup**
   ```cmd
   cd frontend
   npm install
   ```

5. **Build Frontend for Production**
   ```cmd
   npm run build
   ```

6. **Run Services**
   ```cmd
   # Terminal 1 - Backend
   cd backend
   venv\Scripts\activate
   python main.py
   
   # Terminal 2 - Serve Frontend (in production, use Nginx)
   npx serve -s dist
   ```

## Linux Deployment (Ubuntu/Debian)

### Prerequisites
- Ubuntu 18.04+ or Debian 10+
- Python 3.8+
- Node.js 16+

### Step-by-Step Deployment

1. **Update System Packages**
   ```bash
   sudo apt update
   sudo apt upgrade -y
   ```

2. **Install Prerequisites**
   ```bash
   sudo apt install python3 python3-pip nodejs npm -y
   ```

3. **Clone or Copy the Project**
   ```bash
   git clone <repository-url>
   cd NeuroXVision
   ```

4. **Backend Setup**
   ```bash
   cd backend
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```

5. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run build
   ```

6. **Install Process Manager (PM2)**
   ```bash
   npm install -g pm2
   ```

7. **Run Services with PM2**
   ```bash
   # Backend
   pm2 start backend/main.py --name "neuroxvision-backend" --interpreter="venv/bin/python"
   
   # Frontend (serve built files)
   pm2 serve frontend/dist 3000 --name "neuroxvision-frontend"
   ```

8. **Save PM2 Processes**
   ```bash
   pm2 save
   pm2 startup
   ```

## Docker Deployment (Recommended for Production)

### Prerequisites
- Docker Engine
- Docker Compose

### Docker Setup

1. **Create Dockerfile for Backend**
   ```dockerfile
   FROM python:3.9-slim
   
   WORKDIR /app
   
   COPY backend/requirements.txt .
   RUN pip install -r requirements.txt
   
   COPY backend/ .
   
   EXPOSE 8000
   
   CMD ["python", "main.py"]
   ```

2. **Create Dockerfile for Frontend**
   ```dockerfile
   FROM node:16-alpine as build
   
   WORKDIR /app
   
   COPY frontend/package*.json ./
   RUN npm install
   
   COPY frontend/ .
   
   RUN npm run build
   
   FROM nginx:alpine
   
   COPY --from=build /app/dist /usr/share/nginx/html
   
   EXPOSE 80
   
   CMD ["nginx", "-g", "daemon off;"]
   ```

3. **Create docker-compose.yml**
   ```yaml
   version: '3.8'
   
   services:
     backend:
       build:
         context: .
         dockerfile: Dockerfile.backend
       ports:
         - "8000:8000"
       volumes:
         - ./backend/models:/app/models
       environment:
         - PYTHONPATH=/app
   
     frontend:
       build:
         context: .
         dockerfile: Dockerfile.frontend
       ports:
         - "80:80"
       depends_on:
         - backend
   ```

4. **Deploy with Docker Compose**
   ```bash
   docker-compose up -d
   ```

## Nginx Reverse Proxy Configuration

For production deployments, use Nginx as a reverse proxy:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend static files
    location / {
        root /path/to/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # Backend API proxy
    location /api/ {
        proxy_pass http://localhost:8000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

## Environment Variables

Configure environment variables for different deployment environments:

### Backend Environment Variables
```bash
# .env file in backend directory
API_HOST=0.0.0.0
API_PORT=8000
MODEL_PATH=./models/federated_brain_stroke_manual.h5
DEBUG=False
```

### Frontend Environment Variables
```bash
# .env file in frontend directory
VITE_API_URL=https://your-domain.com/api
VITE_APP_TITLE=NeuroXVision
```

## SSL/TLS Configuration

For production deployments, enable HTTPS:

1. **Obtain SSL Certificate** (Let's Encrypt)
   ```bash
   sudo certbot --nginx -d your-domain.com
   ```

2. **Nginx SSL Configuration**
   ```nginx
   server {
       listen 443 ssl;
       server_name your-domain.com;
       
       ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
       
       # Frontend and backend configuration (same as above)
   }
   
   # Redirect HTTP to HTTPS
   server {
       listen 80;
       server_name your-domain.com;
       return 301 https://$server_name$request_uri;
   }
   ```

## Monitoring and Logging

### Backend Logging
The backend uses Python's logging module. Logs are written to stdout by default.

### Frontend Logging
Frontend errors can be monitored through browser developer tools.

### System Monitoring
Consider using these tools for monitoring:
- **PM2** (for Node.js process monitoring)
- **Prometheus + Grafana** (for metrics)
- **ELK Stack** (for log aggregation)

## Backup and Recovery

### Model Backup
Regularly backup the model file:
```bash
cp backend/models/federated_brain_stroke_manual.h5 /backup/location/
```

### Configuration Backup
Backup configuration files:
```bash
cp backend/.env /backup/location/
cp frontend/.env /backup/location/
```

## Scaling Considerations

### Horizontal Scaling
- Use load balancers for multiple backend instances
- Implement database replication for data persistence
- Use CDN for frontend static assets

### Vertical Scaling
- Increase RAM and CPU resources
- Use GPU acceleration for model inference
- Optimize database queries

## Security Considerations

### Backend Security
- Use environment variables for secrets
- Implement rate limiting
- Validate all input data
- Keep dependencies updated

### Frontend Security
- Sanitize user inputs
- Implement Content Security Policy (CSP)
- Use HTTPS exclusively

### Network Security
- Restrict backend API access
- Use firewalls to limit exposed ports
- Implement proper authentication (future enhancement)

## Maintenance

### Regular Updates
1. Update dependencies regularly:
   ```bash
   # Backend
   pip install --upgrade -r requirements.txt
   
   # Frontend
   npm update
   ```

2. Monitor for security vulnerabilities:
   ```bash
   # Backend
   pip audit
   
   # Frontend
   npm audit
   ```

### Performance Monitoring
- Monitor API response times
- Track model inference performance
- Watch system resource usage

## Troubleshooting Production Issues

### Common Production Issues

1. **Model Loading Failures**
   - Check file permissions on model files
   - Verify model file integrity
   - Ensure sufficient memory for model loading

2. **API Performance Degradation**
   - Check system resources (CPU, memory)
   - Monitor concurrent connections
   - Profile slow endpoints

3. **Frontend Asset Loading Issues**
   - Verify Nginx configuration
   - Check file permissions
   - Clear browser cache

### Log Analysis
Check logs for error patterns:
```bash
# Backend logs (if using PM2)
pm2 logs neuroxvision-backend

# System logs
journalctl -u neuroxvision.service

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

## Conclusion

This deployment guide covers the essential steps for deploying NeuroXVision in various environments. For production deployments, consider using containerization with Docker and orchestration tools like Kubernetes for better scalability and management.

Always test deployments in a staging environment before rolling out to production, and implement proper monitoring and alerting to ensure system reliability.