# Codificador de NeuCodec (int8)

Lo usa «Audio con tu voz» en el dispositivo (Chat IA y Scrito) para aprender una voz nueva: convierte tu grabación (16 kHz) en códigos NeuCodec.

Es [NeuralCodecs/neucodec-encoder-ONNX](https://huggingface.co/NeuralCodecs/neucodec-encoder-ONNX) (exportación ONNX del codificador de [neuphonic/neucodec](https://huggingface.co/neuphonic/neucodec), con w2v-BERT 2.0 hasta la capa 16) reducido de 1,8 GB a 550 MB:

- las multiplicaciones de matrices, en int8 (cuantización dinámica de ONNX Runtime, `MatMulInteger`);
- los pesos grandes de las convoluciones, guardados en fp16 y pasados a fp32 al cargar.

Está partido en 6 trozos (`part0` … `part5`, unidos en orden) porque GitHub no admite archivos de más de 100 MB.

Licencias: Apache 2.0 (NeuCodec, la exportación ONNX) y MIT (w2v-BERT 2.0 de Meta).
