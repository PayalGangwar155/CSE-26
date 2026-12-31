const EventEmitter = require('events');

class Element extends EventEmitter {
  constructor(id) {
    super();
    this.id = id;
  }
  addEventListener(type, handler) { this.on(type, handler); }
  removeEventListener(type, handler) { this.off(type, handler); }
  dispatchEvent(type) { this.emit(type, { type, target: this.id }); }
}

const button = new Element('submitBtn');
const onClick = (e) => console.log(`${e.type} event on #${e.target}`);

button.addEventListener('click', onClick);
button.once('focus', (e) => console.log(`${e.type} (runs only once)`));

button.dispatchEvent('click');
button.dispatchEvent('focus');
button.dispatchEvent('focus');

button.removeEventListener('click', onClick);
button.dispatchEvent('click');
console.log('click listeners left:', button.listenerCount('click'));
