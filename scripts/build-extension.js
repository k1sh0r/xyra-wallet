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
// IMPORTANT: Only replace /_next/ paths, NOT __next (React root div ID)
const htmlFiles = ['index.html', '404.html'];

htmlFiles.forEach(file => {
  const filePath = path.join(outDir, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Replace /_next/ paths but preserve __next (React root ID)
    // Use regex to match /_next/ but not __next
    content = content.replace(/\/_next\//g, '/next/');
    
    // Ensure React root div has correct ID (__next)
    // Fix any incorrect IDs that might exist
    content = content.replace(/id="next"/g, 'id="__next"');
    content = content.replace(/id='next'/g, "id='__next'");
    content = content.replace(/id="_next"/g, 'id="__next"');
    content = content.replace(/id='_next'/g, "id='__next'");
    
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
  
  // Update paths in popup.html (only /_next/ paths, preserve __next)
  indexContent = indexContent.replace(/\/_next\//g, '/next/');
  
  // CRITICAL: Ensure React root div has correct ID (__next, not next or _next)
  // React requires id="__next" for hydration to work properly
  indexContent = indexContent.replace(/id="next"/g, 'id="__next"');
  indexContent = indexContent.replace(/id='next'/g, "id='__next'");
  indexContent = indexContent.replace(/id="_next"/g, 'id="__next"');
  indexContent = indexContent.replace(/id='_next'/g, "id='__next'");
  
  fs.writeFileSync(popupHtmlPath, indexContent);
  console.log('✓ Created popup.html from index.html with width constraint');
  console.log('✓ Verified React root div ID is __next');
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

