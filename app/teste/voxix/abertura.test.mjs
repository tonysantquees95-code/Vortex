import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (c) => readFileSync(new URL(`../../../${c}`, import.meta.url), "utf8");

test("Android: o endereço do Voxix embutido começa com barra", () => {
  const caminho = ler("android/src/VoxixActivity.java").match(/put\("appStartPath", "([^"]+)"\)/)?.[1];
  assert.equal(new URL(`https://localhost${caminho}`).href, "https://localhost/voxix.html");
});

test("Windows: a janela do Voxix é criada por um comando assíncrono (no Windows o síncrono trava)", () => {
  assert.match(ler("desktop/src-tauri/src/main.rs"), /#\[tauri::command\]\s*async fn abrir_voxix/);
});
