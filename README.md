# Luan Lourenço · agentes de IA e automação

Portfólio estático. A capa oferece os cinco projetos em HTML, inclusive com JavaScript desligado. O fluxograma é uma página opcional. Abrir um case não inicia o tour nem exige um serviço externo.

## Arquivos

- `index.html`: apresentação, contribuição individual em cada projeto, links e contato. Os ids `#openbot`, `#t3`, `#shape`, `#rag` e `#mascot` são endereços diretos.
- `planta.html`: fluxograma com navegação por teclado, console, tour, filtros e leitura em texto.
- `assets/links.js`: abre os detalhes de um case por fragmento e mantém os endereços antigos do fluxograma.
- `assets/data.js` e `assets/app.js`: somente o conteúdo público e a interação da planta. Ao editar o conteúdo, confira também os resumos em `index.html`.
- `assets/base.css`, `assets/styles.css` e `assets/planta.css`: regras comuns, capa e planta, respectivamente. Atualize `?v=` nos arquivos HTML ao mudar os recursos.
- `assets/fonts/`: subconjuntos latinos de Archivo e IBM Plex Mono servidos localmente, obtidos de Fontsource 5.2.6. Licenças SIL OFL 1.1 incluídas.
- `assets/portfolio-luan.png`: imagem de compartilhamento, 1200 × 630. A imagem e o rodapé usam o croqui de `assets/croqui-controle.svg`.

## Prévia

Abra `index.html` ou sirva a pasta a partir da raiz:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Navegue até http://127.0.0.1:8765/. Não é necessário instalar dependências, compilar ou configurar chaves. Para testar o fluxograma, use Tab, Enter ou espaço; dentro de cada ficha, ← e → navegam e Esc retorna ao controle de origem. O console aceita `ajuda`.

## GitHub Pages

O conteúdo de publicação fica na raiz, com `.nojekyll`. No repositório `luanalourenco0/luanalourenco0.github.io`, confirme que a fonte escolhida em Settings → Pages corresponde à raiz da branch de produção. Se o domínio mudar, atualize as URLs canônicas e de compartilhamento nas duas páginas. Não há workflow, rastreamento nem chamadas a APIs.
