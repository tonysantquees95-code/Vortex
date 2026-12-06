# Vortex (Android + Windows) — notas para quem mexe no código

## Regra de ouro: toda mudança de função vai para a tela "O que há de novo"
- Qualquer melhoria que mude o que o app faz ou como se usa (função nova, fluxo melhorado, correção de erro visível) ganha uma linha em `app/src/novidades.ts`.
- `id` = o maior id existente + 1; `tipo` = `novo`, `melhoria` ou `correcao`; `titulo` curto; `texto` em português simples, dizendo o que mudou para a pessoa (não o que mudou no código).
- A tela aparece sozinha depois da atualização e mostra só o que a pessoa ainda não viu (não depende do número da versão). Na primeira instalação ela não aparece: quem explica é a apresentação.
- O teste `app/teste/novidades.test.mjs` confere ids, tipos e textos.

## Apresentação da primeira abertura
- Tour (`app/src/tour.ts`, `telas/Tour.tsx`) → termos (`termos.ts`, `telas/Termos.tsx`) → configuração com as permissões explicadas (`telas/Configuracao.tsx`).
- Função nova: acrescente (ou ajuste) um passo em `TOUR`. Permissão nova: explique o porquê antes de pedir. Mudou o texto dos termos: suba `VERSAO_DOS_TERMOS`.
- A apresentação e os termos também ficam em Ajustes › Sobre.

## Teste visual das telas
- `app/teste-visual/telas.mjs` (motor) + `config.mjs` (telas a visitar) — `npm run build && npm run test:visual` abre o app (motor de demonstração, sem celular) em 7 tamanhos (celular pequeno até janela do Windows) e confere se cada tela e janela cabe, não estoura para o lado e se todo botão dá para alcançar. Roda na publicação e guarda as fotos como artefato `fotos-das-telas`.
- Tela ou janela nova: acrescente um cenário em `config.mjs`.

## Feedback e relato de erro
- Ajustes › Sobre tem "Enviar feedback" e "Reportar um erro": abrem `telas/FeedbackDoApp.tsx` (página do servidor `/feedback?app=vortex&v=<versão>&p=<plataforma>` num iframe, com o visual do app). Os relatos chegam no Painel Dev › Feedback. Windows: o CSP do `tauri.conf.json` precisa de `frame-src` do servidor. Cenário `feedback` no teste visual.

## Temas prontos, conquistas, continuar e funções dentro do jogo
- Temas prontos (`TEMAS_PRONTOS` em `app/src/tema.ts`, tela em Ajustes › Visual): cada um é só um pacote de cor, fundo, formato, cartas, ícones, brilho e luz; `aplicarPronto` nunca mexe em foto, capa, botões do jogo nem controles; `prontoAtual` marca qual está em uso. Fundos novos: `crt`, `vidro` (usa a capa em foco, bem desfocada) e `preto` (OLED). Tema novo = uma linha em `TEMAS_PRONTOS` (o teste confere ids e fundos válidos).
- Conquistas (`app/src/conquistas.ts`, lógica pura e testada; tela em Ajustes › Conquistas): tudo é calculado da biblioteca (jogos de Android instalados não contam); só se guarda quais a pessoa já viu (`vortex.conquistas.vistas`). Na primeira vez nada é "novo" (sem chuva de avisos). Conquista nova = uma linha em `REGRAS`.
- Continuar: o cartão `.continuar-cartao` (capa + tempo) aparece na prévia do Início e leva ao último jogo.
- Windows (RetroArch): `Configuracao.filtro` ("", crt, lcd, suave, nenhum) e `sem_retroceder`; `extras_retroarch` (`core/src/emuladores.rs`) acrescenta retroceder só nos consoles leves (`aceita_retroceder`), avanço rápido 4x, miniatura nos estados e a pasta `capturas`. Os atalhos de teclado são os padrões do RetroArch (F2/F4/F6/F7/R/Espaço/F8); com controle, Start+Select abre o menu. A tela é `AjustesDoJogo` (Ajustes › Emuladores) e a ponte é `motor.ajustesDeJogo`.
- Android (Game Bar, `GameBar.java` + `JogoActivity.java`): estados salvos em 3 espaços (`files/states/<jogo>-<n>.state`), "voltar 3 s/6 s" (só consoles leves, `LEVES`; guarda uma foto do estado a cada 0,5 s na memória), foto da tela por `PixelCopy` (Imagens › Vortex) e filtro de imagem (0 padrão do núcleo, 1 nítido, 2 suave, 3 TV de tubo, 4 LCD, por `ShaderConfig` com reflexão). Toda leitura/gravação de estado roda na linha do vídeo do jogo (`naLinhaDoJogo`), nunca no meio de um quadro. Só dá para testar de verdade no aparelho; o APK só compila no GitHub Actions.
- Estados e fotos ficam só no aparelho (não vão para a nuvem de saves).

## Voxix dentro do Vortex (decisão de 2026-11-26)
- O Voxix é uma segunda página do mesmo app (`app/voxix.html` + `src/voxix-main.tsx` + `src/voxix/**`, entrada extra no `vite.config.ts`; testes em `teste/voxix/`). Windows: comando `abrir_voxix` (`main.rs`) abre/foca a janela "voxix" (fecha junto com a principal; `capabilities` e CSP já liberam a janela e o `wss://`). Android: `VoxixActivity.java` (BridgeActivity com `server.appStartPath = "voxix.html"`, `taskAffinity` própria = cartão separado nos recentes, `resizeableActivity` = tela dividida), declarada no manifesto pelo `app.yml` junto com RECORD_AUDIO/POST_NOTIFICATIONS. Botão "Voxix" no `Dock` quando `motor.abrirVoxix` existe. Mudou a interface? Ajuste `ponte/{tauri,android,demo,tipos}.ts`.
- O Voxix embutido tem login próprio (`voxix.sessao`, chaves `voxix.*` no localStorage): a sessão do Vortex fica no Rust/Java e o token não chega ao JS.
- "Jogando agora": Windows = `presenca_do_jogo` (`core/src/api.rs`, fio que manda `PUT /voxix/jogando` a cada 60 s enquanto o emulador vive e avisa vazio ao fechar); Android = `comecarPresenca` (`VortexPlugin.java`, `Nuvem.avisarJogando`). Sem perfil no Voxix o servidor responde 409 e nada acontece. Jogos nativos do Android (fora do Vortex) ainda NÃO são detectados (precisaria de "acesso ao uso"). Termos na versão 4 (parágrafo do Voxix).
- Perfil e @ (`src/voxix/telas/PerfilEPrivacidade.tsx`): `MeuPerfil` (Ajustes › Meu perfil, @ e privacidade: mais jogados, conquistas, trocar @ a cada 30 dias, quem vê "jogando agora": amigos/todos/invisível) e `VerPerfil` (menu da conversa › Ver perfil). Troca de @ de outra pessoa: `reagrupar` (`armazem.ts`, testado) junta a conversa velha à nova pelo id das mensagens na próxima carga do histórico. Conquistas: `App.tsx` manda as feitas por `enviarConquistasAoVoxix` (`voxix/conquistasDoVortex.ts`) se houver sessão do Voxix. Cenário visual do Voxix embutido ainda não existe (`voxix.html` fica fora do `test:visual`).

## Vortex é grátis, mas só abre com o Vetorial ID (decisões de 2026-11-25 e 2026-11-26)
- Porta de entrada da Vetorial Tech: sem plano e sem pagamento, mas a Vetorial Tech precisa saber quem baixa e usa. `telas/Portao.tsx` mostra a tela "Entre no Vortex" (e-mail e senha do Vetorial ID, ou criar conta no site) enquanto `conta.estado().logado` for falso; logado = abre (a sessão fica guardada, então funciona sem internet). Quem já tinha o app cai nessa tela na abertura seguinte. Não há mais trava por plano (`trava.ts` sem uso); o servidor libera `/vortex/*` para qualquer conta. Termos na versão 3. Recurso extra pago só se o Toni pedir.

## Teste de segurança (igual em todos os apps da suíte)
- `app/teste/seguranca.test.mjs` roda junto com os outros testes e na publicação: se falhar, a publicação para. Confere o repositório inteiro: segredo escrito no código (chaves, tokens, senhas), arquivo que nunca pode ser versionado (.env, chaves de assinatura), CSP do Tauri sem `unsafe-eval`/curinga, manifesto do Android (debug, tráfego http, componente exposto sem permissão, `QUERY_ALL_PACKAGES`), `eval`, HTML montado com texto (`innerHTML`), endereço `http://` fora da máquina local, segredo no log, HTTPS desligado e WebView com acesso perigoso.
- Exceção justificada = uma linha em `seguranca.permitidos.json` (regra, arquivo, trecho e MOTIVO de verdade); sem motivo, não vale. Texto digitado pela pessoa ou vindo de site/servidor nunca entra em HTML sem escapar (`textContent` ou `esc()`).
- O arquivo é o mesmo em todos os apps: mudou uma regra? Mude em todos. Achou uma brecha nova? Escreva primeiro um teste que a reproduz.


## Manual do app (aparece no botão "Manual" do Painel Dev)
- `MANUAL.md` na raiz explica o app: pastas, onde fica cada coisa, como voltar atrás. É público: só diz ONDE ficam as chaves, nunca os valores.
- Mudança importante (função nova, pasta nova, arquivo que passa a mandar em algo, regra nova, decisão): acrescente uma linha NO TOPO da tabela "Movimentações importantes" do `MANUAL.md` (data, o que mudou, onde) e ajuste o trecho que ficou velho. Os últimos commits o Painel Dev já mostra sozinho; o manual guarda o que vale lembrar.

## Nomes dos produtos (teste que barra nome antigo)
- `app/teste/nomes.test.mjs` (o mesmo arquivo em todos os repositórios) reprova a publicação se um nome antigo aparecer em texto que a pessoa vê (Valeny, Vindexial, Vortexial, Vindex PDF, Vênus Vitrine, Hyperion, Valen Robô e o acento quebrado de PDFácil). Troca de nome nova = acrescente o par em `PROIBIDOS` em TODOS os repositórios. Exceção de verdade (pasta antiga a migrar, frase de teste) = uma linha com MOTIVO em `nomes.permitidos.json`. Novidades antigas já mostradas não contam.
