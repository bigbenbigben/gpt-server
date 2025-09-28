// arduino.js

// serialportモジュールのインポート
const { SerialPort, ReadlineParser } = require('serialport');

// モック時のイベントエミッター
const EventEmitter = require("events");

// 指定されたミリ秒だけ待機する関数
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Arduinoとのシリアル通信を管理する関数
function createArduino(portPath = '/dev/serial0', baudRate = 115200) {
    // 環境変数 MOCK=1 ならモックに切り替え
    if (process.env.MOCK === '1') {
        const bus = new EventEmitter();
        // server.js から使うAPIと互換にする
        const api = {
        onData: (cb) => bus.on('data', cb),
        send: (msg) => {
            // 「Arduinoへ送ったつもり」の処理
            console.log(`[MOCK→Arduino] ${msg}`);
        },
        // テスト用の隠しAPI（server.jsからは触らない想定）
        _inject: (msg) => {
            // 実機から届いたことにする（末尾改行は任意）
            bus.emit('data', msg.endsWith('\n') ? msg : msg + '\n');
        }
        };
        return api;
    }
    const port = new SerialPort({ path: portPath, baudRate });
    const parser = port.pipe(new ReadlineParser({ delimiter: '\n' }));

    return {
    onData: (callback) => parser.on('data', callback),
    send: (msg) => port.write(msg + '\n')
    };
}

module.exports = createArduino;

