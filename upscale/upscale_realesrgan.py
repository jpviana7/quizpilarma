"""Aumenta a resolução de fotos com Real-ESRGAN (x4plus), modelo treinado para
fotos reais com compressão JPEG, ruído e desfoque.

Uso:  python upscale_realesrgan.py entrada.jpg saida.png
Requisitos: pip install realesrgan-ncnn-py pillow  (Python 3.8–3.12, driver Vulkan)
"""
import sys
import time
from PIL import Image
from realesrgan_ncnn_py import Realesrgan

entrada, saida = sys.argv[1], sys.argv[2]
img = Image.open(entrada).convert("RGB")
print(f"Entrada: {img.width}x{img.height}")

t0 = time.time()
# model=4 -> realesrgan-x4plus (fotos reais); tilesize processa em blocos para poupar memória
upscaler = Realesrgan(gpuid=0, model=4, tilesize=200)
out = upscaler.process_pil(img)

ext = saida.lower().rsplit(".", 1)[-1]
out.save(saida, quality=95) if ext in ("jpg", "jpeg") else out.save(saida)
print(f"Saída: {out.width}x{out.height} em {time.time() - t0:.0f}s -> {saida}")
