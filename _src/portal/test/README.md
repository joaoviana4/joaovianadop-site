# Testar o PØRTAL Studio sem tocar em dados reais

- `mock.mjs`: um Supabase falso (PostgREST, sessão, ficheiros) dentro do browser de teste. Cada tabela é uma lista em `db`;
  as funções `rpc` devolvem o que se lhes disser. A sessão já vem iniciada: **nunca é preciso a password**.
- `exemplo.mjs`: um teste pequeno (barra do projeto, uma tabela, o calendário da app de tarefas no tamanho de um iPhone).
- `eslint.config.mjs`: as regras do lint.

## Passos

```sh
# na raiz do repositório
sh _src/portal/build.sh                    # constrói para studio/
python3 -m http.server 4176 &              # serve o site em http://localhost:4176/studio/
node _src/portal/test/exemplo.mjs          # precisa do playwright (npm i -g playwright; npx playwright install chromium)

# lint (numa pasta à parte, para não sujar o repositório)
mkdir -p /tmp/lint && cp _src/portal/test/eslint.config.mjs /tmp/lint/ && cp -r _src/portal/src /tmp/lint/src
cd /tmp/lint && npm i eslint globals && npx eslint src/*.js
```

Há 3 erros antigos conhecidos no lint (dois `no-self-assign` e a chave `eye` repetida em `ICON`, em `lib.js`): não são novos.
O mock não tem Realtime: o que é "ao vivo" testa-se com duas páginas e o caminho de gravar com versão (`updated_at`).
