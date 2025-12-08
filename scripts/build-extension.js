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
const htmlFiles = ['index.html', '404.html'];

htmlFiles.forEach(file => {
  const filePath = path.join(outDir, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/_next/g, 'next');
    fs.writeFileSync(filePath, content);
    console.log(`✓ Updated ${file}`);
  }
});

// Create popup.html from index.html with width constraint
// This must happen AFTER updating index.html paths
const indexHtmlPath = path.join(outDir, 'index.html');
const popupHtmlPath = path.join(outDir, 'popup.html');

if (fs.existsSync(indexHtmlPath)) {
  let indexContent = fs.readFileSync(indexHtmlPath, 'utf8');
  
  // Inject width style into the head if not already present
  // This sets the actual popup window size (html and body must both be set)
  if (!indexContent.includes('width:450px') && !indexContent.includes('width: 450px')) {
    // Find the <head> tag and add style after it
    // Setting html and body to fixed width controls the popup window dimensions
    indexContent = indexContent.replace(
      /<head>/,
      `<head><style>html,body{width:450px;min-height:600px;margin:0;padding:0;overflow-x:hidden;box-sizing:border-box}*{box-sizing:border-box}</style>`
    );
  }
  
  fs.writeFileSync(popupHtmlPath, indexContent);
  console.log('✓ Created popup.html from index.html with width constraint');
  
  // Also update popup.html paths (in case it references _next)
  let popupContent = fs.readFileSync(popupHtmlPath, 'utf8');
  popupContent = popupContent.replace(/_next/g, 'next');
  fs.writeFileSync(popupHtmlPath, popupContent);
}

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

