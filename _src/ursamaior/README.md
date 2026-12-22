# URSA MAIOR → joaovianadop.com/ursamaior

Jogo 3D no browser (three.js). O repositório é público, por isso **o jogo e o código-fonte estão aqui cifrados** (AES-256-GCM):
- `ursamaior/ceu-*.bin`: o jogo (código, modelos, texturas, luz). A página de entrada pede a chave à função `studio.ursamaior_abrir()` (Supabase BlackCat), que só a dá às contas da tabela `studio.ursamaior_acesso`.
- O jogo vai em várias partes `ceu-*.bin`, porque o alojamento não aceita ficheiros com mais de 25 MiB. Ficheiros em `assets/<pasta>/` ganham uma parte só deles, que desce depois de o jogo abrir; pedem-se com `get('<pasta>/x.bin')` quando fazem falta, nunca no arranque.
- `_src/ursamaior/fonte.bin`: o código-fonte e os materiais. **Nunca pôr aqui a fonte nem a chave em claro.**

## Mudar o jogo
1. Chave: `select chave from studio.ursamaior_chave` (conector do Supabase). Guardar num ficheiro fora do repositório.
2. Abrir a fonte: `node _src/ursamaior/abrir.mjs <chave.txt> <pasta fora do repositório>`; lá dentro `npm i --legacy-peer-deps`.
3. Cenário em `src/level.js`, regras em `src/main.js`, personagem em `src/player.js`, luz dos materiais em `src/light.js`. Se mudarem paredes, móveis ou velas: compilar `bake.c` (gcc -O3 -march=native -ffast-math -fopenmp … -lm, para `build/bake`) e correr `sh b.sh bake 400`.
4. `node pack.mjs <chave.txt> <raiz do site>` constrói, cifra e escreve `ursamaior/` e `fonte.bin`.
5. Testar com `test/acesso.py` (Supabase falso; site em localhost:4176). Commit e push em `main`.

História: motor de cenas em `src/historia.js`; portas, charadas e respostas em `src/memorias.js` (uma memória nova = uma entrada lá + um ficheiro como `src/alentejo.js`); gato em `src/jalapeno.js`; espelho em `src/espelho.js`; gira-discos em `src/giradiscos.js` (as faixas não vêm no pacote). Personagens esculpidas por `gato.py`, `fada.py`, `joao.py` e `casal.py` (escrevem para `assets/`).

Interações: em `src/main.js`, secção INTERAÇÕES; cada coisa com que se interage é um `add({ id, p, r, label, act })`.

Dar acesso a mais alguém: acrescentar a conta a `studio.ursamaior_acesso`.

Modelos: esqueleto e animações Mixamo (Xbot, exemplos do three.js); sofá © Darmstadt Graphics Group / Wayfair e câmara © UX3D (Khronos glTF Sample Assets; ver as licenças lá). Personagens, texturas, luz e som feitos de raiz; fala gerada com Kokoro (Apache 2.0). Letras Cinzel e Cormorant Garamond (OFL).
