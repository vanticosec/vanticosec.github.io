# Vantico Trust Center

Site estático (HTML, CSS e JavaScript puros), sem build.

```
index.html            página única com todas as seções
assets/css/style.css  estilos (cores nas variáveis do topo)
assets/js/main.js     dados de controles/documentos + interações
assets/img/logo.svg   logo
```

## Rodar localmente

```sh
python3 -m http.server 8000
```

Abra http://localhost:8000.

## Editar conteúdo

- Textos das seções: `index.html`.
- Lista de controles e documentos: arrays `CONTROLS` e `DOCS` em `assets/js/main.js`.

Todo o conteúdo atual é lorem ipsum.
