// Emergency deployment script
const fs = require('fs');
const path = require('path');

console.log('Emergency deployment - forcing video fixes');
console.log('Timestamp:', new Date().toISOString());

// Force a new build hash by touching files
const heroPath = path.join(__dirname, 'client/src/components/hero-section.tsx');
fs.utimesSync(heroPath, new Date(), new Date());

console.log('Files touched for deployment');