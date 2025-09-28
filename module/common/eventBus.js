// eventBus.js

// イベントエミッター
const EventEmitter = require("events");
const procBus = new EventEmitter();
module.exports = procBus;
