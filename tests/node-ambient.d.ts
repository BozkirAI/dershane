declare const __dirname: string;

declare module 'node:fs' {
  export interface Dirent {
    name: string;
    isDirectory(): boolean;
    isFile(): boolean;
  }

  export interface Stats {
    size: number;
  }

  export interface BufferLike {
    readonly byteLength: number;
    toString(encoding?: string, start?: number, end?: number): string;
    readUInt16LE(offset: number): number;
    readUInt32LE(offset: number): number;
    readInt16LE(offset: number): number;
  }

  export function existsSync(path: string): boolean;
  export function statSync(path: string): Stats;
  export function readFileSync(path: string): BufferLike;
  export function readFileSync(path: string, encoding: 'utf-8' | 'utf8'): string;
  export function readdirSync(
    path: string,
    options: { withFileTypes: true },
  ): Dirent[];

  const fsDefault: {
    existsSync: typeof existsSync;
    statSync: typeof statSync;
    readFileSync: typeof readFileSync;
    readdirSync: typeof readdirSync;
  };
  export default fsDefault;
}

declare module 'node:path' {
  export function resolve(...paths: string[]): string;
  export function join(...paths: string[]): string;
  export function relative(from: string, to: string): string;

  const pathDefault: {
    resolve: typeof resolve;
    join: typeof join;
    relative: typeof relative;
  };
  export default pathDefault;
}
