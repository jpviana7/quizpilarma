// Aumenta a resolução de uma imagem com IA (ESRGAN) usando UpscalerJS + TensorFlow.
// Uso: node upscale.js entrada.png saida.png [2|3|4]
const fs = require('fs');
const tf = require('@tensorflow/tfjs-node');
const Upscaler = require('upscaler/node');

const [input, output, scaleArg = '4'] = process.argv.slice(2);
const scale = Number(scaleArg);
const model = require(`@upscalerjs/esrgan-thick/${scale}x`);

(async () => {
  const upscaler = new Upscaler({ model });
  const image = tf.node.decodeImage(fs.readFileSync(input), 3);
  console.log(`Entrada: ${image.shape[1]}x${image.shape[0]}  escala: ${scale}x`);
  const t0 = Date.now();
  const result = await upscaler.upscale(image, {
    output: 'tensor',
    patchSize: 96,   // processa em blocos para economizar memória
    padding: 8,      // sobreposição entre blocos para evitar emendas visíveis
    progress: (p) => process.stdout.write(`\r${(p * 100).toFixed(0)}%`),
  });
  const png = await tf.node.encodePng(result.clipByValue(0, 255).toInt());
  fs.writeFileSync(output, png);
  console.log(`\nSaída: ${result.shape[1]}x${result.shape[0]} em ${((Date.now() - t0) / 1000).toFixed(0)}s -> ${output}`);
})();
