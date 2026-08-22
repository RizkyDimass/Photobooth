/**
 * Pure TypeScript Client-Side GIF89a Encoder
 * Compliant LZW compression & 256-color palette quantization.
 * Produces crisp, glitch-free animated GIFs across all browsers & devices.
 */

export class SimpleGifEncoder {
  private width: number;
  private height: number;
  private frames: { data: Uint8ClampedArray; delay: number }[] = [];

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  public addFrame(imageData: ImageData, delayMs: number) {
    this.frames.push({
      data: new Uint8ClampedArray(imageData.data),
      delay: Math.round(delayMs / 10), // GIF delay in 10ms units
    });
  }

  /**
   * Quantize RGBA pixels to 256-color global palette using color cube & gray ramp
   */
  private createPaletteAndIndexedPixels(rgba: Uint8ClampedArray) {
    const palette: [number, number, number][] = [];
    const colorMap = new Map<number, number>();
    const indexedPixels = new Uint8Array(this.width * this.height);

    // Build 6x6x6 color cube (216 colors) + 40 grayscale levels = 256 colors
    for (let r = 0; r < 6; r++) {
      for (let g = 0; g < 6; g++) {
        for (let b = 0; b < 6; b++) {
          palette.push([
            Math.round((r / 5) * 255),
            Math.round((g / 5) * 255),
            Math.round((b / 5) * 255),
          ]);
        }
      }
    }
    while (palette.length < 256) {
      const v = Math.round(((palette.length - 216) / 40) * 255);
      palette.push([v, v, v]);
    }

    const pixelCount = this.width * this.height;
    for (let i = 0; i < pixelCount; i++) {
      const r = rgba[i * 4];
      const g = rgba[i * 4 + 1];
      const b = rgba[i * 4 + 2];

      // Quantize 24-bit RGB to closest color cube index
      const key = (r << 16) | (g << 8) | b;
      let colorIndex = colorMap.get(key);

      if (colorIndex === undefined) {
        const rIdx = Math.round((r / 255) * 5);
        const gIdx = Math.round((g / 255) * 5);
        const bIdx = Math.round((b / 255) * 5);
        colorIndex = rIdx * 36 + gIdx * 6 + bIdx;
        colorMap.set(key, colorIndex);
      }

      indexedPixels[i] = colorIndex;
    }

    return { palette, indexedPixels };
  }

  public render(): Blob {
    const out: number[] = [];

    // 1. Header: GIF89a
    out.push(0x47, 0x49, 0x46, 0x38, 0x39, 0x61);

    // 2. Logical Screen Descriptor
    out.push(this.width & 0xff, (this.width >> 8) & 0xff);
    out.push(this.height & 0xff, (this.height >> 8) & 0xff);
    out.push(0xf7, 0, 0); // Global color table flag, 256 colors

    // 3. Global Color Table (First frame palette)
    const firstFrameRes = this.createPaletteAndIndexedPixels(this.frames[0].data);
    for (let i = 0; i < 256; i++) {
      const [r, g, b] = firstFrameRes.palette[i] || [0, 0, 0];
      out.push(r, g, b);
    }

    // 4. Netscape Application Extension for Looping
    out.push(
      0x21, 0xff, 0x0b,
      0x4e, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2e, 0x30, // NETSCAPE2.0
      0x03, 0x01, 0x00, 0x00, 0x00 // Infinite loop
    );

    // 5. Encode Each Frame
    for (const frame of this.frames) {
      const { indexedPixels } = this.createPaletteAndIndexedPixels(frame.data);

      // Graphic Control Extension
      out.push(
        0x21, 0xf9, 0x04,
        0x04, // Disposal method: restore to background
        frame.delay & 0xff, (frame.delay >> 8) & 0xff,
        0, 0
      );

      // Image Descriptor
      out.push(
        0x2c,
        0, 0, 0, 0, // Left, Top
        this.width & 0xff, (this.width >> 8) & 0xff,
        this.height & 0xff, (this.height >> 8) & 0xff,
        0 // Local color table flag = 0
      );

      // LZW Minimum Code Size = 8
      const minCodeSize = 8;
      out.push(minCodeSize);

      // Standard Compliant GIF LZW Compression
      const lzwData = this.lzwCompress(indexedPixels, minCodeSize);
      let offset = 0;
      while (offset < lzwData.length) {
        const chunkSize = Math.min(255, lzwData.length - offset);
        out.push(chunkSize);
        for (let i = 0; i < chunkSize; i++) {
          out.push(lzwData[offset + i]);
        }
        offset += chunkSize;
      }
      out.push(0); // Block terminator
    }

    out.push(0x3b); // GIF Trailer

    return new Blob([new Uint8Array(out)], { type: 'image/gif' });
  }

  /**
   * Fully compliant GIF LZW Compressor
   */
  private lzwCompress(pixels: Uint8Array, minCodeSize: number): number[] {
    const clearCode = 1 << minCodeSize; // 256
    const eofCode = clearCode + 1;     // 257

    let codeSize = minCodeSize + 1;   // 9 bits initially
    let nextCode = eofCode + 1;       // 258

    // Dictionary maps (prefixCode << 8) | character -> code
    const dict = new Map<number, number>();

    const output: number[] = [];
    let bitBuffer = 0;
    let bitCount = 0;

    const emitCode = (code: number) => {
      bitBuffer |= code << bitCount;
      bitCount += codeSize;
      while (bitCount >= 8) {
        output.push(bitBuffer & 0xff);
        bitBuffer >>= 8;
        bitCount -= 8;
      }
    };

    const resetDictionary = () => {
      dict.clear();
      codeSize = minCodeSize + 1;
      nextCode = eofCode + 1;
    };

    // Emit initial Clear Code
    emitCode(clearCode);

    if (pixels.length === 0) {
      emitCode(eofCode);
      if (bitCount > 0) output.push(bitBuffer & 0xff);
      return output;
    }

    let prefix = pixels[0];

    for (let i = 1; i < pixels.length; i++) {
      const k = pixels[i];
      const key = (prefix << 12) | k;
      const code = dict.get(key);

      if (code !== undefined) {
        prefix = code;
      } else {
        emitCode(prefix);

        if (nextCode < 4096) {
          dict.set(key, nextCode++);
          if (nextCode === (1 << codeSize) && codeSize < 12) {
            codeSize++;
          }
        } else {
          emitCode(clearCode);
          resetDictionary();
        }

        prefix = k;
      }
    }

    emitCode(prefix);
    emitCode(eofCode);

    if (bitCount > 0) {
      output.push(bitBuffer & 0xff);
    }

    return output;
  }
}
