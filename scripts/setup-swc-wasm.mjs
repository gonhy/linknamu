// Windows 애플리케이션 제어 정책이 Next.js 네이티브 SWC(.node)를 차단하는 환경에서
// WASM 컴파일러(@next/swc-wasm-nodejs)를 Next.js가 찾는 위치로 복사합니다.
// (Next.js의 자동 다운로드는 Windows에서 `spawn npm` 오류로 실패함)
import { cpSync, existsSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

let src;
try {
  src = dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
} catch {
  process.exit(0); // 패키지가 없으면 아무것도 하지 않음
}

const nextDir = dirname(require.resolve("next/package.json"));
const dest = join(nextDir, "wasm", "@next", "swc-wasm-nodejs");

if (existsSync(dest)) rmSync(dest, { recursive: true, force: true });
cpSync(src, dest, { recursive: true });
console.log(`[setup-swc-wasm] copied to ${dest}`);
