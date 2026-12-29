import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { Transform } from "node:stream";
import xxhashWasm from "xxhash-wasm";

let xxhashApiPromise = null;

export function getXxhashApi() {
  xxhashApiPromise ??= xxhashWasm();
  return xxhashApiPromise;
}

function swap64(n) {
  const buffer = Buffer.alloc(8);
  buffer.writeBigUInt64LE(n);
  return buffer.readBigUInt64BE();
}

export async function makeHashStream(algo) {
  if (algo === "xxhash64") {
    const api = await getXxhashApi();
    return new HashStream(algo, api);
  }
  return new HashStream(algo);
}

class HashStream extends Transform {
  state;
  finalised = false;
  cachedDigest = null;
  /**
   * Прямой конструктор доступен только для SHA-1/SHA-256 — для xxhash64
   * вызывающие ОБЯЗАНЫ идти через `makeHashStream` (асинхронный WASM-инит).
   * Сделать сам конструктор асинхронным нельзя, не сломав контракт
   * наследника Transform.
   */
  constructor(algo, xxhashApi) {
    super();
    if (algo === "xxhash64") {
      if (!xxhashApi) {
        throw new Error("HashStream: xxhash64 requires `makeHashStream` (WASM async init)");
      }
      this.state = { algo, xxhasher: xxhashApi.create64(0n) };
    } else {
      this.state = { algo, nodeHash: createHash(algo) };
    }
  }
  _transform(chunk, _encoding, callback) {
    try {
      if (this.state.algo === "xxhash64") {
        this.state.xxhasher.update(new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength));
      } else {
        this.state.nodeHash.update(chunk);
      }
      this.push(chunk);
      callback();
    } catch (err) {
      callback(err);
    }
  }
  /**
   * Подмешивает `chunk` в текущий хэш, НЕ эмитя его дальше по стриму.
   * Нужен резюм-коду, который должен сложить ранее скачанные байты в digest
   * до того, как новый стрим возьмёт верх. После вызова стрим продолжает
   * работать как обычно.
   */
  prefill(chunk) {
    if (this.cachedDigest !== null) {
      throw new Error("HashStream.prefill called after digestHex");
    }
    if (this.state.algo === "xxhash64") {
      this.state.xxhasher.update(new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength));
    } else {
      this.state.nodeHash.update(chunk);
    }
  }
  /**
   * Возвращает хэш как lowercase hex-строку. Результат кэшируется — звать
   * можно сколько угодно раз. Бросает, если стрим ещё не завершился: хэш
   * частичного содержимого хуже, чем исключение.
   */
  digestHex() {
    if (this.cachedDigest !== null) return this.cachedDigest;
    if (!this.finalised) {
      throw new Error("HashStream.digestHex called before _flush (stream not finished)");
    }
    if (this.state.algo === "xxhash64") {
      const raw = this.state.xxhasher.digest();
      const swapped = swap64(raw);
      this.cachedDigest = swapped.toString(16).padStart(16, "0");
    } else {
      this.cachedDigest = this.state.nodeHash.digest("hex").toLowerCase();
    }
    return this.cachedDigest;
  }
  _flush(callback) {
    this.finalised = true;
    callback();
  }
}

export async function hashFile(path, algo, signal) {
  if (algo === "xxhash64") {
    const api = await getXxhashApi();
    const hasher = api.create64(0n);
    const stream2 = createReadStream(path, { signal });
    for await (const chunk of stream2) {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      hasher.update(new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength));
    }
    return swap64(hasher.digest()).toString(16).padStart(16, "0");
  }
  const hash = createHash(algo);
  const stream = createReadStream(path, { signal });
  for await (const chunk of stream) {
    hash.update(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return hash.digest("hex").toLowerCase();
}
