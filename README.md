# Vantico Trust Center

Site estático (HTML, CSS e JavaScript puros), sem build. Visual baseado em vantico.com.br
(fonte Satoshi, azul `#1C51C6`, botões em pílula, padrão de grade).

```
index.html                      estrutura da página
assets/css/style.css            estilos (variáveis de cor no topo)
assets/js/main.js               conteúdo + interações
assets/fonts/Satoshi-Variable.woff2
assets/img/logo-vantico.svg     logo horizontal
assets/img/logo.svg             favicon
```

## Rodar localmente

```sh
python3 -m http.server 8000
```

## Editar conteúdo

Quase todo o conteúdo fica em arrays no topo de `assets/js/main.js`:
`COMPLIANCE`, `DOCS`, `CONTROLS`, `SUBPROCESSORS`, `UPDATES`, `FAQ`, `DATA_COLLECTED`.
As contagens nas abas e a busca (⌘K) são geradas a partir deles.

Documento restrito pode ser linkado direto: `?solicitar=<id-do-documento>`.

Todo o conteúdo atual é lorem ipsum.
