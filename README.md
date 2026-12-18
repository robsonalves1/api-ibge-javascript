# Dados IBGE – Estados Brasileiros

Projeto front-end simples que consome a API de Localidades do IBGE e exibe a lista de estados brasileiros na tela quando o usuário clica em um botão.

## Deploy

A aplicação está publicada na Vercel e pode ser acessada aqui:

**🔗 [api-ibge-javascript.vercel.app](https://api-ibge-javascript.vercel.app/)**

[![Deploy com Vercel](https://img.shields.io/badge/Vercel-Deploy-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://crud-javascript-tau.vercel.app/)

---

## Visão geral

- Ao abrir a página, o usuário vê um título e um botão.
- Ao clicar no botão, o JavaScript faz uma requisição à API do IBGE.
- Os estados retornados (já ordenados por nome) são exibidos em uma lista na página.

## Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+), com `async/await` e `fetch`
- API de Localidades do IBGE (pública, sem necessidade de chave)

Não há frameworks nem dependências para instalar.

## Estrutura de arquivos

```
projeto/
├── index.html   → estrutura da página
├── style.css    → estilos visuais
├── script.js    → lógica: busca dos dados e montagem da lista
└── README.md    → esta documentação
```

## Como executar

1. Salve os arquivos na mesma pasta.
2. Abra o `index.html` no navegador (duplo clique ou, no VS Code, a extensão Live Server).
3. Clique em **Veja os estados brasileiros**.

É necessário ter conexão com a internet, pois os dados vêm da API do IBGE.

## Como funciona

Fluxo da aplicação:

1. O usuário clica no botão `#btn-estados`.
2. O evento de clique chama a função `getDadosEstados()`.
3. A função faz um `fetch` ao endpoint do IBGE e converte a resposta para JSON.
4. A lista `#ul-estados` é limpa.
5. Para cada estado, um `<li>` é criado com o nome e adicionado à lista.



Decisões de implementação:

- **`async/await`**: deixa o código assíncrono mais legível do que encadear `.then()`.
- **`addEventListener("click", getDadosEstados)` sem parênteses**: passa a função como referência. Com parênteses, ela rodaria ao carregar a página, e não no clique.
- **`<li>` dentro de `<ul>`**: é a estrutura HTML correta para listas.

### style.css

O CSS define um visual simples e centralizado:

- `*`: reseta margens e paddings e usa `box-sizing: border-box`.
- `body`: fundo cinza claro e conteúdo centralizado com flexbox.
- `h1` e `button`: cor azul-escura, botão com cantos arredondados e efeito `:hover`.
- `#ul-estados`: remove os marcadores da lista e limita a largura a 400px.
- `#ul-estados li`: cada estado aparece como um "cartão" branco com sombra leve.

## API utilizada

**Endpoint:**

```
GET https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome
```

O parâmetro `orderBy=nome` devolve os estados em ordem alfabética.

<!-- ## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| Clicar no botão não faz nada | `id` diferente entre HTML e JS, ou caminho errado do `script.js` | Conferir os ids e abrir o Console (F12) para ver erros |
| Estados aparecem duplicados | Falta o `lista.innerHTML = ""` | Manter essa linha antes do `for` |
| A lista aparece assim que a página abre | Função passada com parênteses no `addEventListener` | Usar `getDadosEstados`, sem `()` |
| Página sem estilo | `<link>` do CSS ausente ou com caminho errado | Conferir `href="style.css"` no `<head>` |
| Erro de rede no Console | Sem internet ou API fora do ar | Verificar a conexão e tentar novamente |

## Melhorias futuras

- **Tratamento de erros**: envolver o código da função em `try/catch` e mostrar uma mensagem amigável ao usuário.
- **Estado de carregamento**: exibir "Carregando..." enquanto a requisição não termina.
- **Mais informações**: mostrar sigla e região junto ao nome (`estado.sigla`, `estado.regiao.nome`).
- **Municípios**: ao clicar em um estado, buscar as cidades em `/localidades/estados/{UF}/municipios`.
- **Busca**: adicionar um campo para filtrar os estados por nome. -->

*Projeto desenvolvido para fins educacionais.*