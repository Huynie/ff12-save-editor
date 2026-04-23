import { SAVE_HEADER_SIZE, OFF } from './offsets.js';

// --- Primitive read/write ---

export function readU8(buf, offset) {
  return buf[SAVE_HEADER_SIZE + offset];
}

export function readU16(buf, offset) {
  const o = SAVE_HEADER_SIZE + offset;
  return buf[o] | (buf[o + 1] << 8);
}

export function readI32(buf, offset) {
  const o = SAVE_HEADER_SIZE + offset;
  return (buf[o] | (buf[o+1] << 8) | (buf[o+2] << 16) | (buf[o+3] << 24));
}

export function readU32(buf, offset) {
  return readI32(buf, offset) >>> 0;
}

export function writeU8(buf, offset, val) {
  buf[SAVE_HEADER_SIZE + offset] = val & 0xff;
}

export function writeU16(buf, offset, val) {
  const o = SAVE_HEADER_SIZE + offset;
  buf[o]     = val & 0xff;
  buf[o + 1] = (val >> 8) & 0xff;
}

export function writeI32(buf, offset, val) {
  const o = SAVE_HEADER_SIZE + offset;
  buf[o]     = val & 0xff;
  buf[o + 1] = (val >> 8)  & 0xff;
  buf[o + 2] = (val >> 16) & 0xff;
  buf[o + 3] = (val >> 24) & 0xff;
}

export function readF32(buf, offset) {
  const o = SAVE_HEADER_SIZE + offset;
  const arr = new Uint8Array([buf[o], buf[o+1], buf[o+2], buf[o+3]]);
  return new DataView(arr.buffer).getFloat32(0, true);
}

export function writeF32(buf, offset, val) {
  const o = SAVE_HEADER_SIZE + offset;
  const arr = new Uint8Array(4);
  new DataView(arr.buffer).setFloat32(0, val, true);
  for (let i = 0; i < 4; i++) buf[o + i] = arr[i];
}

// --- Character block helpers ---

export function charBase(charIdx) {
  return OFF.FIRST_CHARACTER + charIdx * OFF.CHAR_SIZE;
}

// --- File format parsers ---

// PSU (Memory Linker) format: 512-byte header, then content entries.
// The main save data is in the first content entry large enough to be a save.
export function parsePSU(rawBytes) {
  let pos = 512;
  const numEntries = rawBytes[4] | (rawBytes[5] << 8) | (rawBytes[6] << 16) | (rawBytes[7] << 24);
  for (let i = 1; i <= numEntries; i++) {
    pos += 512;
    const entryLen = rawBytes[pos-512+4] | (rawBytes[pos-512+5]<<8) | (rawBytes[pos-512+6]<<16) | (rawBytes[pos-512+7]<<24);
    if (entryLen > 0x8000) {
      return rawBytes.slice(pos, pos + entryLen);
    }
    pos += Math.ceil(entryLen / 1024) * 1024;
  }
  return rawBytes;
}

export function detectAndExtract(bytes, ext) {
  if (ext === '.psu') {
    return { data: parsePSU(bytes), format: 'psu', original: bytes };
  } else if (ext === '.cbs') {
    // CodeBreaker: compressed — treat as raw
    return { data: bytes, format: 'cbs', original: bytes };
  } else if (ext === '.max' || ext === '.pws') {
    // AR Max: LZARI compressed — treat as raw
    return { data: bytes, format: 'armax', original: bytes };
  } else {
    return { data: bytes, format: 'raw', original: bytes };
  }
}
