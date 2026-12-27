# Autostima — e-commerce demonstrativo

Projeto de portfólio de uma loja fictícia de moda feminina, desenvolvido por Amanda Candido Franco Leal, desenvolvedora fullstack júnior. A Autostima não é uma loja real: não há checkout, pagamento, cadastro de clientes nem envio de produtos. O objetivo é demonstrar a construção de uma página inicial de e-commerce com HTML, CSS e JavaScript.

**[Acesse o projeto ao vivo](https://amandacfleal.github.io/autostima-ecommerce/)**

![Pré-visualização do projeto](assets/images/preview1.png)

## Visão geral

Página única (landing page) com banner principal, categorias, lançamentos, ofertas, newsletter demonstrativa e rodapé. O escopo real é o front-end dessa página: os produtos e preços são exemplos fixos no HTML, sem banco de dados, sem API e sem integração com meios de pagamento.

## Tecnologias utilizadas

- **HTML5:** estrutura semântica da página.
- **CSS3:** estilos personalizados em `css/style.css` e `css/componentes.css`.
- **Tailwind CSS:** classes utilitárias para layout e responsividade em diferentes telas.
- **JavaScript:** interações da página em `js/main.js`, como menu mobile, carrinho mínimo e controle da newsletter.

## Estrutura do projeto

```text
autostima-ecommerce/
├── assets/
│   └── images/
├── css/
│   ├── componentes.css
│   └── style.css
├── js/
│   ├── componentes.js
│   └── main.js
├── index.html
└── README.md
```

## Como rodar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/amandacfleal/autostima-ecommerce.git
```

2. Entre na pasta do projeto:

```bash
cd autostima-ecommerce
```

3. Abra o arquivo `index.html` no navegador, ou use a extensão Live Server do VS Code para servir a página localmente com atualização automática.

## Funcionalidades

- **Seções da página:** banner principal, categorias em destaque, lançamentos (novidades), ofertas e newsletter.
- **Menu mobile:** o botão de menu abre e fecha a navegação em telas pequenas.
- **Carrinho mínimo:** clicar em "Comprar" soma o item ao contador do carrinho, mostra o aviso "Produto adicionado ao carrinho" e o ícone do carrinho exibe um resumo com quantidade e total. É uma demonstração no navegador, sem persistência nem finalização de compra.
- **Newsletter demonstrativa:** o envio mostra uma mensagem de sucesso na própria página; nenhum e-mail é enviado ou armazenado.
- **Navegação suave:** os links internos rolam até as seções correspondentes da página.
- **Acessibilidade básica:** textos alternativos nas imagens, rótulos nos botões de compra e no campo de e-mail, foco visível e carregamento preguiçoso (`loading="lazy"`) nas imagens de produtos.

## Processo de desenvolvimento

1. **Concepção:** definição do layout e da estrutura da página.
2. **Estrutura (HTML):** marcação das seções da loja fictícia.
3. **Estilização (CSS/Tailwind):** layout responsivo em rosa e branco.
4. **Interatividade (JavaScript):** menu mobile, carrinho mínimo e newsletter.
5. **Revisão:** correções de links, acessibilidade e textos.

## Autora

Desenvolvido por **Amanda Candido Franco Leal** — Desenvolvedora Fullstack Júnior.

- **GitHub:** [amandacfleal](https://github.com/amandacfleal)
- **LinkedIn:** [Amanda Leal](https://www.linkedin.com/in/amanda-leal-18788a209/)
- **E-mail:** amandalealcontato@gmail.com
