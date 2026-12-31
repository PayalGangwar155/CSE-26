const fs = require('fs');

console.log('1. Synchronous start');

setTimeout(() => console.log('setTimeout (timers phase)'), 0);
setImmediate(() => console.log('setImmediate (check phase)'));
Promise.resolve().then(() => console.log('Promise (microtask)'));
process.nextTick(() => console.log('process.nextTick (before promises)'));

console.log('2. Synchronous end');

// Inside an I/O callback, setImmediate always runs before setTimeout
fs.readFile(__filename, () => {
  console.log('--- inside I/O callback ---');
  setTimeout(() => console.log('I/O: setTimeout'), 0);
  setImmediate(() => console.log('I/O: setImmediate'));
  process.nextTick(() => console.log('I/O: nextTick'));
});
