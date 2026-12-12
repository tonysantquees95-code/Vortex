# Manual — Vortex

> Escrito para a Vetorial Tech. Não contém segredos: só diz ONDE ficam. Visão de todos os apps: Manual da Vetorial Tech (Drive).

Emulador de jogos retrô, grátis, que só abre com o Vetorial ID. Contém o Voxix embutido.

## Onde fica cada coisa
- `core/src/*.rs` (Windows): `emuladores.rs` (RetroArch), `biblioteca.rs`, `nucleos.rs`, `nuvem.rs` (saves), `plataformas.rs`, `modo_jogo.rs`.
- `android/src/`: `JogoActivity.java`, `GameBar.java` (estados, voltar no tempo, filtros), `NucleosAndroid.java`, `VortexPlugin.java`, `VoxixActivity.java`.
- `app/src/` interface; `app/voxix.html` + `src/voxix/` = Voxix embutido. `catalogo/`: jogos e núcleos.

## Regras
- Estados salvos e fotos ficam só no aparelho. O APK só compila no GitHub; só se testa de verdade no aparelho.

## Padrão da suíte (vale para este app)
- `novidades.ts` / `Novidades.kt`: tela "O que há de novo"; `apresentacao.ts`: tour e termos (`VERSAO_DOS_TERMOS`).
- `teste/` (lógica) e `teste/seguranca.test.mjs` (segurança; se falha, a publicação para); `teste-visual/` (7 tamanhos).
- `FeedbackDoApp`: "Enviar feedback / Reportar erro" abre a página do servidor.
- Atualização por dentro: o app pergunta ao servidor `/atualizacao`, que olha as publicações (tags) deste repositório.
- A chave de assinatura dos APKs não está aqui: o fluxo pede ao servidor (`REPOS_PERMITIDOS`).


## Como voltar atrás se algo quebrar
- No GitHub: aba **Actions** mostra o fluxo vermelho; **Code › Commits** mostra o commit culpado; abra o commit e toque em **⋯ › Revert** (cria um commit novo que desfaz o anterior).
- O número da versão sempre sobe: a versão boa volta como número novo, nunca se republica um número antigo.
- Banco de dados e dados dos usuários não voltam com o código (migrações só andam para frente).

## Movimentações importantes
Uma linha por mudança que valha lembrar (a mais nova em cima). O Painel Dev também mostra os últimos commits automaticamente.

| Data | O que mudou | Onde |
| --- | --- | --- |
| 2026-12-11 | Auditoria lote 1: APK sai com `assembleRelease` (não depurável; mesma chave permanente, instala por cima) e o teste de segurança barra `assembleDebug`/`debuggable` e exceção com trecho vazio. Atualizador só aceita URL `github.com/tonysantquees95-code/(royalhub\|Vortex)/releases/download/...` com asset conhecido (nomes antigo e novo na transição), SHA-256 obrigatório e reconferido antes de instalar (Windows e Android) | `.github/workflows/app.yml`, `app/teste/seguranca.test.mjs`, `app/src/atualizacao.ts`, `desktop/src-tauri/src/main.rs`, `android/src/VortexPlugin.java` |
| 2026-12-06 | Teste `nomes.test.mjs`: barra nome antigo em texto visível (roda com os outros testes e na publicação) | `app/teste/nomes.test.mjs`, `nomes.permitidos.json` |
| 2026-12-06 | Textos visíveis: Valeny AI vira Mayvis AI e o Vindexial vira Vlop Clean | `app/src/**`, `android/src/` |
| 2026-12-06 | Renomeado: Vortexial passa a se chamar RoyalHub (só o nome visível; o logo com LEDs ganhou as letras ROYALHUB em `LogoVortex.tsx`, que também aparece na abertura). Ficaram como estavam: identificador `tech.vetorial.vortex`, nomes de classes e arquivos, pasta de jogos `Vortex/Jogos`, instaladores (`Vortex.apk`, `VortexSetup.exe`) e `productName` do Windows, para não quebrar atualização. A pasta das fotos de tela passou a ser `Pictures/RoyalHub` | `app/src/telas/LogoVortex.tsx`, `capacitor.config.json`, `tauri.conf.json`, `app/src/**` |
| 2026-12-02 | Nome visível passou de Vortex para Vortexial; pastas, pacotes, repositórios e instaladores não mudaram | textos do app, novidades |
| 29/11/2026 | Conserto da abertura do Voxix embutido: no Android o caminho precisa começar com `/`; no Windows o comando que cria a janela precisa ser `async`. Textos do apelido atualizados (termos 4). O Voxix passa a existir só dentro do Vortex | `VoxixActivity.java`, `desktop/src-tauri/src/main.rs`, `app/src/voxix` |
| 2026-11-28 | Emojis usados como ícone de tela viraram desenhos no padrão de ícones do app (apresentação, permissões e botões). Regra: ícone novo nunca é emoji; o teclado de emojis do chat continua. | `app/src/icones.tsx` e telas |
| 2026-11-27 | Manual criado | `MANUAL.md` |
