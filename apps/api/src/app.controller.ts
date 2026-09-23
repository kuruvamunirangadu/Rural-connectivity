import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getRoot() {
    return {
      name: 'RuralConnect API',
      status: 'online',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      message: 'Welcome to RuralConnect Rural Operating System & Platform API',
      endpoints: {
        health: '/health',
        auth: '/auth',
        users: '/users',
        farmers: '/farmers',
        tractors: '/tractors',
        workers: '/workers',
        farmPlans: '/farm-plans',
        marketplace: '/marketplace',
        commerce: '/commerce',
        finance: '/finance',
        home: '/home',
      },
    };
  }

  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}

