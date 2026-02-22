# NeuroXVision Setup Guide

This guide will help you set up and run the NeuroXVision stroke detection system on your local machine.

## System Requirements

- **Operating System**: Windows 10/11, macOS 10.15+, or Linux
- **RAM**: 8GB minimum (16GB recommended)
- **Storage**: 5GB free space
- **Python**: 3.8 or higher
- **Node.js**: 14.0 or higher

## Installation Steps

### 1. Backend Setup

1. **Navigate to the backend directory**:
   ```bash
   cd NeuroXVision/backend
   ```

2. **Create a virtual environment**:
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment**:
   - **Windows**:
     ```bash
     venv\Scripts\activate
     ```
   - **macOS/Linux**:
     ```bash
     source venv/bin/activate
     ```

4. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

5. **Start the backend server**:
   ```bash
   python main.py
   ```

   The backend server will start on `http://localhost:8001`. You should see:
   ```
   INFO:     Uvicorn running on http://0.0.0.0:8001
   ```

### 2. Frontend Setup

1. **Navigate to the frontend directory** (in a new terminal):
   ```bash
   cd NeuroXVision/frontend
   ```

2. **Install Node dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

   The frontend server will start on `http://localhost:3000`. You should see:
   ```
   ➜  Local:   http://localhost:3000/
   ```

## Testing the System

1. **Open your browser** and navigate to `http://localhost:3000`

2. **Upload a test scan**:
   - Click on "Upload" in the navigation
   - Drag and drop an MRI/CT scan image (JPEG/PNG)
   - Click "Detect Stroke"

3. **View results**:
   - The system will analyze the scan and display results
   - You can view confidence scores and visualizations

4. **Generate a PDF report**:
   - On the results page, click "Download Report"
   - A professional diagnostic PDF will be generated and downloaded

## Troubleshooting

### Common Issues

1. **Port already in use**:
   - If port 8001 or 3000 is already in use, modify the port in:
     - `backend/main.py` (line 166)
     - `frontend/vite.config.js` (add `server: { port: 3001 }`)

2. **TensorFlow installation issues**:
   - On Windows, you may need to install Microsoft Visual C++ Redistributable
   - Try: `pip install tensorflow-cpu` for CPU-only version

3. **Permission errors**:
   - Ensure you have write permissions in the project directory
   - On Linux/macOS, you may need to run with `sudo` (not recommended)

### Verifying Installation

1. **Check backend health**:
   Visit `http://localhost:8001/ping` - you should see:
   ```json
   {
     "status": "healthy",
     "message": "NeuroXVision API is running"
   }
   ```

2. **Check frontend**:
   Visit `http://localhost:3000` - you should see the NeuroXVision dashboard

## Production Deployment

### Building the Frontend

1. **Build the production version**:
   ```bash
   npm run build
   ```

2. **Serve the built files**:
   ```bash
   npm run preview
   ```

### Running Backend as a Service

For production environments, consider using a process manager like PM2:

1. **Install PM2**:
   ```bash
   npm install -g pm2
   ```

2. **Start the backend**:
   ```bash
   pm2 start main.py --name "neuroxvision-backend"
   ```

## Updating the System

1. **Pull the latest changes**:
   ```bash
   git pull origin main
   ```

2. **Update backend dependencies**:
   ```bash
   pip install -r requirements.txt --upgrade
   ```

3. **Update frontend dependencies**:
   ```bash
   npm update
   ```

## Support

For issues, questions, or contributions, please:
1. Check the GitHub issues
2. Contact the development team
3. Refer to the documentation in the `docs/` folder

---

*NeuroXVision - Advancing stroke diagnosis through artificial intelligence*