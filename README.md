# LPs Elementar Soluções Ambientais

Protótipos para aprovação das três landing pages por segmento da Elementar, feitos a partir da copy aprovada e da identidade visual da cliente.

**Links de aprovação**

- Índice: https://aprovacoes.3ads.com.br/lps-elementar/
- Indústria: https://aprovacoes.3ads.com.br/lps-elementar/industria/
- Rural: https://aprovacoes.3ads.com.br/lps-elementar/rural/
- Mineração: https://aprovacoes.3ads.com.br/lps-elementar/mineracao/

As páginas têm `noindex, nofollow` e não aparecem em buscadores.

## Estrutura

- `build.mjs`: conteúdo das três páginas e geração dos HTML. Para mudar texto, edite nele e rode `node build.mjs`.
- `layout-v2.mjs` e `assets/v2.css`: layout das LPs (fonte Figtree), rótulos de seção, ícones e fotos por página.
- `assets/styles.css` e `assets/main.js`: estilos e comportamento compartilhados.
- `assets/equipe/`: fotos da equipe e das sócias, enviadas pela Elementar.
- `assets/fotos/`: fotografias provisórias, com origem e licença em `credits.json`.

## Pendências antes de ir ao ar

- Confirmar o número de WhatsApp que recebe os leads (`assets/main.js`).
- Ligar o formulário a um destino real; hoje ele só abre o WhatsApp.
- Inserir os empreendimentos atendidos na LP de Mineração (marcado em âmbar).
- Trocar as fotografias provisórias.
