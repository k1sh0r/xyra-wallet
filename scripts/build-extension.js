const fs = require('fs');
const path = require('path');

// Copy _next directory contents to next directory
const outDir = path.join(__dirname, '../out');
const nextDir = path.join(outDir, '_next');
const newNextDir = path.join(outDir, 'next');

if (fs.existsSync(nextDir)) {
  // Rename _next to next
  if (fs.existsSync(newNextDir)) {
    fs.rmSync(newNextDir, { recursive: true });
  }
  fs.renameSync(nextDir, newNextDir);
  console.log('✓ Renamed _next to next');
}

// Update HTML files to reference 'next' instead of '_next'
const htmlFiles = ['index.html', 'popup.html', '404.html'];

htmlFiles.forEach(file => {
  const filePath = path.join(outDir, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/_next/g, 'next');
    fs.writeFileSync(filePath, content);
    console.log(`✓ Updated ${file}`);
  }
});

// Copy icons directory to out
const iconsSourceDir = path.join(__dirname, '../public/icons');
const iconsDestDir = path.join(outDir, 'icons');

if (fs.existsSync(iconsSourceDir)) {
  if (!fs.existsSync(iconsDestDir)) {
    fs.mkdirSync(iconsDestDir, { recursive: true });
  }
  
  // Copy all icon files
  const iconFiles = fs.readdirSync(iconsSourceDir);
  iconFiles.forEach(file => {
    const sourcePath = path.join(iconsSourceDir, file);
    const destPath = path.join(iconsDestDir, file);
    fs.copyFileSync(sourcePath, destPath);
  });
  console.log('✓ Copied icons to out/icons');
}

console.log('\n✅ Extension build ready! Load the "out" directory in your browser.');

