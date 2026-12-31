const fs = require('fs/promises');
const path = require('path');

const file = path.join(__dirname, 'sample.txt');

async function main() {
  await fs.writeFile(file, 'Hello from Node.js\n');
  console.log('CREATE: file created');

  console.log('READ:', await fs.readFile(file, 'utf8'));

  await fs.appendFile(file, 'This line was added later\n');
  console.log('UPDATE:', await fs.readFile(file, 'utf8'));

  await fs.unlink(file);
  console.log('DELETE: file deleted');
}

main().catch((err) => console.error('Error:', err.message));
