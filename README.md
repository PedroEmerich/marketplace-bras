# BrásDireto — Marketplace do Brás (front-end demonstrativo)

Front-end totalmente navegável do **BrásDireto**, o marketplace das lojas do Brás para quem compra para revender.
Feito em HTML, CSS e JavaScript puro (ES modules), sem build. Os dados ficam no `localStorage` do navegador.

**Demo:** https://pedroemerich.github.io/marketplace-bras/

## O que dá para fazer

**Comprador (lojista)**
- Home com contador das Ofertas do dia, categorias, mais vendidos com filtro e lojas em destaque
- Busca com sugestões ao digitar (produtos e lojas)
- Filtro em camadas: público → departamento → tipo. Tamanho muda conforme o nicho (roupa mostra P/M/G, calçado mostra numeração, nunca misturado). Cor, faixa de preço, filtros de revenda e loja, sempre com contagem
- Menu: Todos os produtos, Ofertas do dia, Mais vendidos (ranking), Descontos (preço riscado e % off), Lojas
- Menu da conta: Meu perfil, Últimas compras e Sair
- Página do produto: galeria com zoom, cores, **grade aberta** por tamanho, preço por faixa de quantidade, estoque
- Cards com **Comprar** (compra direta, vai direto para entrega e Pix) e botão de **carrinho +** (adiciona na hora)
- Catálogo "Todos os produtos" com filtros e cards translúcidos
- Chat com a loja (respostas automáticas)
- Carrinho com várias lojas, **pedido mínimo por loja** com barra de progresso, editar grade
- Checkout em 3 passos: Pedido → Entrega (excursão, transportadora ou retirada) → Pagamento **Pix** (QR, copia e cola, prazo)
- Confirmação com acompanhamento do pedido e "Últimas compras"
- Entrar / criar conta (CNPJ ou MEI, com máscara e validação)

**Lojista do Brás (vendedor)**
- Página "Quero vender" com plano único de 3% (sobre o valor após a taxa do pagamento), FAQ e cadastro
- Retirada direto em cada loja, com endereço de cada uma na entrega
- Painel da loja: pedidos com foto do produto; editar e excluir produto; lançar venda da loja física (baixa estoque); configurações completas (logo, empresa, responsável, endereço com CEP, recebimento)
- Painel da loja (mais): KPIs, pedidos com filtro, mudança de status (separar → enviar), gráfico de vendas,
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
