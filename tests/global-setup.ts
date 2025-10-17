import { chromium } from '@playwright/test';

async function globalSetup() {
  console.log('🚀 Starting global setup...');
  
  // Check if backend services are running
  const services = [
    { name: 'Gateway', url: 'http://localhost:8090/gateway/health' },
    { name: 'Auth', url: 'http://localhost:8091/health' },
    { name: 'Sales', url: 'http://localhost:8092/health' },
    { name: 'Inventory', url: 'http://localhost:8093/health' },
    { name: 'Finance', url: 'http://localhost:8094/health' },
  ];

  const browser = chromium.launch();
  
  for (const service of services) {
    try {
      const response = await fetch(service.url);
      if (response.ok) {
        console.log(`✅ ${service.name} service is healthy`);
      } else {
        console.log(`⚠️  ${service.name} service returned ${response.status}`);
      }
    } catch (error) {
      console.log(`❌ ${service.name} service is not available`);
    }
  }
  
  // Wait a moment for services to be fully ready
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  console.log('✅ Global setup completed');
  await (await browser).close();
}

export default globalSetup;