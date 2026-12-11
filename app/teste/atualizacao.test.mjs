import test from "node:test";
import assert from "node:assert/strict";
import { haNovaVersao, precisaConferir, versaoValida, BUILD } from "../src/atualizacao.ts";

test("só avisa de versão nova quando o build instalado é conhecido e menor", () => {
  assert.equal(haNovaVersao(10, 11), true);
  assert.equal(haNovaVersao(11, 11), false);
  assert.equal(haNovaVersao(0, 50), false);
  assert.equal(haNovaVersao(10, undefined), false);
  assert.equal(BUILD, 0);
});

test("confere de novo só depois de algumas horas (ou se o relógio voltou)", () => {
  const h = 3_600_000;
  assert.equal(precisaConferir(0, 1000), true);
  assert.equal(precisaConferir(1000, 1000 + 2 * h), false);
  assert.equal(precisaConferir(1000, 1000 + 7 * h), true);
  assert.equal(precisaConferir(5000, 1000), true);
});

test("só aceita download da publicação deste app (repo e arquivo, nomes antigo e novo) e com SHA-256", () => {
  const ok = { numero: 12, tag: "1.12", notas: "x", tamanho: 5, sha256: "A".repeat(64), url: "https://github.com/tonysantquees95-code/royalhub/releases/download/1.12/Vortex.apk" };
  assert.equal(versaoValida(ok)?.numero, 12);
  assert.equal(versaoValida(ok)?.sha256, "a".repeat(64));
  // transição da renomeação: repo antigo e arquivo novo também valem
  assert.ok(versaoValida({ ...ok, url: "https://github.com/tonysantquees95-code/Vortex/releases/download/1.12/VortexSetup.exe" }));
  assert.ok(versaoValida({ ...ok, url: "https://github.com/tonysantquees95-code/royalhub/releases/download/1.12/RoyalHub.apk" }));
  assert.ok(versaoValida({ ...ok, url: "https://github.com/tonysantquees95-code/royalhub/releases/download/1.12/RoyalHubSetup.exe" }));
  // outro repositório (mesmo no GitHub), outro arquivo e host disfarçado não valem
  assert.equal(versaoValida({ ...ok, url: "https://github.com/o/r/releases/download/1.12/Vortex.apk" }), null);
  assert.equal(versaoValida({ ...ok, url: "https://github.com/tonysantquees95-code/royalhub/releases/download/1.12/Outro.apk" }), null);
  assert.equal(versaoValida({ ...ok, url: "http://github.com/tonysantquees95-code/royalhub/releases/download/1.12/Vortex.apk" }), null);
  assert.equal(versaoValida({ ...ok, url: "https://github.com.evil.com/tonysantquees95-code/royalhub/releases/download/1.12/Vortex.apk" }), null);
  assert.equal(versaoValida({ ...ok, url: "https://objects.githubusercontent.com/x/Vortex.apk" }), null);
  // SHA-256 é obrigatório: sem ele (ou torto) não há atualização automática
  assert.equal(versaoValida({ ...ok, sha256: "" }), null);
  assert.equal(versaoValida({ ...ok, sha256: "zz" }), null);
  assert.equal(versaoValida(null), null);
});
