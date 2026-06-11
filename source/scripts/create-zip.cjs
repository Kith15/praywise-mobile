const { ZipArchive } = require('archiver');
const { createWriteStream, readdirSync } = require('fs');
const path = require('path');

const projectRoot = path.join(__dirname, '..');
const screenshotsDir = path.join(projectRoot, 'screenshots');
const outputPath = path.join(projectRoot, 'public', 'praywise-screens.zip');

const output = createWriteStream(outputPath);
const archive = new ZipArchive({ zlib: { level: 9 } });

output.on('close', () => {
  console.log(`Archive created: ${archive.pointer()} total bytes`);
  console.log(`Saved to: ${outputPath}`);
});

archive.on('error', (err) => {
  throw err;
});

archive.pipe(output);

// Add each PNG file
const files = readdirSync(screenshotsDir).filter(f => f.endsWith('.png'));
files.forEach(file => {
  archive.file(path.join(screenshotsDir, file), { name: `praywise-screens/${file}` });
});

archive.finalize();
