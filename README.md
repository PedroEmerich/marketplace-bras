# BrásDireto — Marketplace do Brás (front-end demonstrativo)

Front-end totalmente navegável do **BrásDireto**, o marketplace das lojas do Brás para quem compra para revender.
Feito em HTML, CSS e JavaScript puro (ES modules), sem build. Os dados ficam no `localStorage` do navegador.

**Demo:** https://pedroemerich.github.io/marketplace-bras/

## O que dá para fazer

**Comprador (lojista)**
- Home com contador das Ofertas do dia, categorias, mais vendidos com filtro e lojas em destaque
- Busca com sugestões ao digitar (produtos e lojas)
- Listagem com filtros por categoria, preço, tamanho e loja, e ordenação
- Página do produto: galeria com zoom, cores, **grade aberta** por tamanho, preço por faixa de quantidade, estoque
- Cards com **Comprar** (compra direta, vai direto para entrega e Pix) e botão de **carrinho +** (adiciona na hora)
- Catálogo "Todos os produtos" com filtros e cards translúcidos
- Chat com a loja (respostas automáticas)
- Carrinho com várias lojas, **pedido mínimo por loja** com barra de progresso, editar grade
- Checkout em 3 passos: Pedido → Entrega (excursão, transportadora ou retirada) → Pagamento **Pix** (QR, copia e cola, prazo)
- Confirmação com acompanhamento do pedido e "Meus pedidos"
- Entrar / criar conta (CNPJ ou MEI, com máscara e validação)

**Lojista do Brás (vendedor)**
- Página "Quero vender" com planos, FAQ e cadastro
- Painel da loja: KPIs, pedidos com filtro, mudança de status (separar → enviar), gráfico de vendas,
  mais vendidos, alerta de estoque, produtos (ativar/pausar, **cadastrar novo com foto** — aparece na vitrine),
  mensagens, repasses e configurações
- Pedidos feitos no checkout para a Casa Lume Moda aparecem no painel

## Rodar local

```bash
python3 -m http.server 8080
# abra http://localhost:8080
```

Para recomeçar a demo do zero, limpe o `localStorage` do site.

## Estrutura

```
index.html
css/styles.css
js/data.js    # lojas, produtos, pedidos de exemplo
js/icons.js   # ícones e silhuetas
js/app.js     # rotas, telas e interações
```

Fotos: [Unsplash](https://unsplash.com) (licença Unsplash). Se uma foto não carregar, aparece uma silhueta da peça.
Lojas, pessoas e pedidos são fictícios.
