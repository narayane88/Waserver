import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();
const PORT = process.env.PORT || 3110;

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
  origin: '*',
  credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Simple health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    data: {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      accounts: { total: 0 },
      memory: process.memoryUsage(),
      version: process.version,
      platform: process.platform
    },
    message: 'Server is running'
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    data: {
      name: 'Baileys WhatsApp Server',
      version: '1.0.0',
      description: 'Standalone server for managing multiple WhatsApp accounts using Baileys',
      endpoints: {
        status: {
          'GET /api/health': 'Server health check',
        }
      }
    },
    message: 'Baileys WhatsApp Server is running'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    message: `${req.method} ${req.originalUrl} does not exist`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Simple Baileys Server started on port ${PORT}`);
  console.log(`📱 Ready for connections`);
  console.log(`🔗 Health check available at http://localhost:${PORT}/api/health`);
});

export default app;