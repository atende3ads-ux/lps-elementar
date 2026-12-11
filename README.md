# LPs Elementar Soluções Ambientais

Protótipos para aprovação das três landing pages por segmento da Elementar, feitos a partir da copy aprovada e da identidade visual da cliente.

**Links de aprovação**

- Índice: https://aprovacoes.3ads.com.br/lps-elementar/
- Indústria: https://aprovacoes.3ads.com.br/lps-elementar/industria/
- Rural: https://aprovacoes.3ads.com.br/lps-elementar/rural/
- Mineração: https://aprovacoes.3ads.com.br/lps-elementar/mineracao/

As páginas têm `noindex, nofollow` e não aparecem em buscadores.

## Layout em aprovação

A LP de Indústria está no layout novo (`layout-v2.mjs` e `assets/v2.css`, fonte Figtree). Rural e Mineração seguem no layout anterior até a aprovação; depois o novo vale para as três.

## Estrutura

- `build.mjs`: gera as três páginas e o índice. Para mudar texto, edite nele e rode `node build.mjs`.
- `assets/styles.css` e `assets/main.js`: estilos e comportamento compartilhados.
- `assets/fotos/`: fotografias provisórias, com origem e licença em `credits.json`.

## Pendências antes de ir ao ar

- Confirmar o número de WhatsApp que recebe os leads (`assets/main.js`).
- Ligar o formulário a um destino real; hoje ele só abre o WhatsApp.
- Validar com o cliente os números de experiência (vieram do site institucional elementarambiental.com) e os nomes de clientes marcados em âmbar.
- Trocar as fotografias provisórias.
