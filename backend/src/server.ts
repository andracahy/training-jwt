import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { testDatabaseConnection } from './config/database';
import usersRouter from './routes/users';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());

// CORS configuration untuk development
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parser middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Basic health check endpoint
app.get('/health', async (req, res) => {
  const dbConnected = await testDatabaseConnection();
  
  res.status(200).json({
    status: 'OK',
    message: 'JWT Training API Server is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    database: {
      connected: dbConnected,
      type: 'Supabase PostgreSQL'
    }
  });
});

// API routes
app.use('/api/users', usersRouter);

// API routes placeholder
app.get('/api/test', (req, res) => {
  res.json({
    message: 'API endpoint test berhasil!',
    data: {
      server: 'Express.js + TypeScript',
      database: 'Supabase PostgreSQL',
      status: 'Ready for JWT implementation'
    }
  });
});

// Database connection test endpoint
app.get('/api/db-test', async (req, res) => {
  try {
    const connected = await testDatabaseConnection();
    res.json({
      success: true,
      database: {
        connected,
        type: 'Supabase PostgreSQL',
        message: connected ? 'Database connection successful' : 'Database connection failed'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      database: {
        connected: false,
        type: 'Supabase PostgreSQL',
        error: 'Database connection error'
      }
    });
  }
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    path: req.originalUrl,
    method: req.method
  });
});

// Global error handler
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Server Error:', error);
  
  res.status(error.status || 500).json({
    error: process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : error.message,
    ...(process.env.NODE_ENV !== 'production' && { stack: error.stack })
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 JWT Training API Server running on port ${PORT}`);
  console.log(`📖 Health check: http://localhost:${PORT}/health`);
  console.log(`🧪 Test endpoint: http://localhost:${PORT}/api/test`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

export default app;