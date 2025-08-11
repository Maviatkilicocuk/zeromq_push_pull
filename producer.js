const zeromq = require("zeromq");

// Soket türü...

const socket = new zeromq.Push();

runProducer();

async function runProducer() {
  await socket.bind("tcp://127.0.0.1:9000");
  console.log("Producer veri gönderme işlemi için hazırdır.");
  process.stdin.once("data", async () => {
    for (let i = 0; i <= 10000; i++) {
      await socket.send(i +". Evrenin anlamı 42'dir");
    }
  });
}
