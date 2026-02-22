# NeuroXVision Deployment Guide

This guide covers deploying NeuroXVision in various environments including local development, staging, and production.

## Deployment Architecture

```
┌─────────────────┐    ┌──────────────────┐
│   Frontend      │    │    Backend       │
│   (React)       │◄──►│   (FastAPI)      │
│   Port: 3000    │    │   Port: 8001     │
└─────────────────┘    └──────────────────┘
                              │
                       ┌──────▼──────┐
                       │   Models    │
                       │  (TensorFlow)│
                       └─────────────┘
```

## Local Development Deployment

### Prerequisites

- Python 3.8+
- Node.js 14+
- 8GB RAM minimum

### Steps

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd NeuroXVision
   ```

2. **Set up backend**:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   python main.py
   ```

3. **Set up frontend** (in a new terminal):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the application**:
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:8001`

## Docker Deployment

### Building Docker Images

1. **Backend Dockerfile** (`backend/Dockerfile`):
   ```dockerfile
   FROM python:3.9-slim
   
   WORKDIR /app
   
   COPY requirements.txt .
   RUN pip install --no-cache-dir -r requirements.txt
   
   COPY . .
   
   EXPOSE 8001
   
   CMD ["python", "main.py"]
   ```

2. **Frontend Dockerfile** (`frontend/Dockerfile`):
   ```dockerfile
   FROM node:16-alpine
   
   WORKDIR /app
   
   COPY package*.json ./
   RUN npm ci --only=production
   
   COPY . .
   
   RUN npm run build
   
   EXPOSE 3000
   
   CMD ["npm", "run", "preview"]
   ```

### Docker Compose Setup

Create `docker-compose.yml` in the root directory:

```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8001:8001"
    volumes:
      - ./backend:/app
    environment:
      - PYTHONPATH=/app

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    volumes:
      - ./frontend:/app
    depends_on:
      - backend
```

### Running with Docker Compose

```bash
docker-compose up --build
```

## Production Deployment

### Server Requirements

- Ubuntu 20.04 LTS or CentOS 8
- 16GB RAM minimum
- 2 CPU cores minimum
- 10GB disk space
- SSL certificate (Let's Encrypt recommended)

### Nginx Reverse Proxy Configuration

Create `/etc/nginx/sites-available/neuroxvision`:

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
    
    location /api/ {
        proxy_pass http://localhost:8001/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/neuroxvision /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### SSL with Let's Encrypt

```bash
sudo certbot --nginx -d your-domain.com
```

### Process Management with PM2

1. **Install PM2 globally**:
   ```bash
   npm install -g pm2
   ```

2. **Start backend with PM2**:
   ```bash
   cd backend
   pm2 start main.py --name "neuroxvision-backend" --interpreter python3
   ```

3. **Start frontend with PM2**:
   ```bash
   cd frontend
   pm2 start npm --name "neuroxvision-frontend" -- run preview
   ```

4. **Save PM2 configuration**:
   ```bash
   pm2 save
   ```

5. **Set PM2 to start on boot**:
   ```bash
   pm2 startup
   ```

## Environment Variables

Create `.env` files for configuration:

### Backend (.env)
```env
# Server settings
HOST=0.0.0.0
PORT=8001

# Model settings
MODEL_PATH=./models/stroke_model.h5

# Security
SECRET_KEY=your-secret-key-here
```

### Frontend (.env)
```env
# API settings
VITE_API_URL=http://localhost:8001

# Application settings
VITE_APP_NAME=NeuroXVision
```

## Monitoring and Logging

### Backend Logging

The backend logs to stdout/stderr by default. For persistent logging:

1. **Configure logging in `main.py`**:
   ```python
   import logging
   logging.basicConfig(
       filename='logs/app.log',
       level=logging.INFO,
       format='%(asctime)s %(levelname)s %(message)s'
   )
   ```

2. **Log rotation**:
   ```bash
   # Add to crontab
   0 0 * * * logrotate /etc/logrotate.d/neuroxvision
   ```

### Frontend Monitoring

Use browser developer tools and analytics:

1. **Error tracking**:
   ```javascript
   window.addEventListener('error', (e) => {
       console.error('Frontend error:', e.error);
   });
   ```

2. **Performance monitoring**:
   ```javascript
   // Measure page load times
   window.addEventListener('load', () => {
       const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
       console.log('Page load time:', loadTime, 'ms');
   });
   ```

## Backup and Recovery

### Data Backup Strategy

1. **Model backups**:
   ```bash
   # Weekly model backup
   tar -czf models-backup-$(date +%Y%m%d).tar.gz backend/models/
   ```

2. **Database backup** (if applicable):
   ```bash
   # Daily database backup
   pg_dump neuroxvision > db-backup-$(date +%Y%m%d).sql
   ```

3. **Configuration backup**:
   ```bash
   tar -czf config-backup-$(date +%Y%m%d).tar.gz .env backend/.env frontend/.env
   ```

### Disaster Recovery Plan

1. **Restore procedure**:
   ```bash
   # Stop services
   pm2 stop all
   
   # Restore models
   tar -xzf models-backup-20230101.tar.gz -C backend/
   
   # Restore database
   psql neuroxvision < db-backup-20230101.sql
   
   # Start services
   pm2 start all
   ```

## Scaling Considerations

### Horizontal Scaling

For high-traffic deployments:

1. **Load balancer setup**:
   ```nginx
   upstream backend_nodes {
       server backend1:8001;
       server backend2:8001;
       server backend3:8001;
   }
   
   server {
       location /api/ {
           proxy_pass http://backend_nodes;
       }
   }
   ```

2. **Database replication**:
   - Set up PostgreSQL master-slave replication
   - Configure read replicas for analytics

### Vertical Scaling

Upgrade server resources:
- CPU: Minimum 4 cores
- RAM: Minimum 32GB
- Storage: SSD with at least 100GB

## Security Best Practices

### Network Security

1. **Firewall configuration**:
   ```bash
   # Allow only necessary ports
   ufw allow 22    # SSH
   ufw allow 80    # HTTP
   ufw allow 443   # HTTPS
   ufw enable
   ```

2. **Rate limiting**:
   ```nginx
   # In nginx config
   limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
   
   location /api/ {
       limit_req zone=api burst=20 nodelay;
       proxy_pass http://localhost:8001/;
   }
   ```

### Application Security

1. **API security**:
   - Implement API rate limiting
   - Use authentication tokens
   - Validate all inputs

2. **Frontend security**:
   - Enable Content Security Policy
   - Sanitize user inputs
   - Use secure headers

## Maintenance Schedule

### Daily Tasks

- Check application logs
- Monitor system resources
- Verify backup completion

### Weekly Tasks

- Update system packages
- Review security logs
- Test disaster recovery

### Monthly Tasks

- Performance tuning
- Security audits
- Update dependencies

---

*NeuroXVision - Advancing stroke diagnosis through artificial intelligence*