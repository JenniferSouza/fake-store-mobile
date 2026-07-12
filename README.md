# Fake Store Mobile

Aplicação desenvolvida em React Native com Expo e TypeScript para consulta e gerenciamento de produtos utilizando a Fake Store API.

## Tecnologias

* React Native
* Expo
* TypeScript
* React Navigation
* Axios
* AsyncStorage

## Funcionalidades

* Listagem de produtos
* Busca local por nome
* Filtro por categoria
* Detalhes do produto
* Favoritos com persistência local
* Tela de favoritos
* Pull to Refresh
* Estados de carregamento e erro
* Nova tentativa em caso de falha

## API

Endpoints utilizados da Fake Store API:

* `GET /products`
* `GET /products/{id}`
* `GET /products/categories`
* `GET /products/category/{category}`

## Como executar

Clone o repositório e acesse o projeto:

```bash
git clone https://github.com/JenniferSouza/fake-store-mobile
cd fake-store-mobile
```

Instale as dependências:

```bash
npm install
```

Inicie o projeto:

```bash
npx expo start
```

A aplicação pode ser executada utilizando o Expo Go ou um emulador compatível.

## Estrutura e decisões técnicas

O projeto foi organizado separando componentes, telas, hooks, serviços, contextos e navegação.

A comunicação com a API está centralizada em uma instância Axios e em um serviço de produtos. A lógica de listagem, busca, filtro e atualização foi encapsulada no hook `useProducts`.

Os favoritos são gerenciados através da Context API e persistidos localmente utilizando AsyncStorage.

A navegação utiliza React Navigation com parâmetros tipados em TypeScript. Na tela de detalhes, apenas o ID do produto é enviado pela rota e os dados são carregados através da API.

Também foram utilizados `FlatList`, `useMemo` e `useCallback` para organização e otimização dos principais fluxos da aplicação.

## Limitações

A aplicação depende da disponibilidade da Fake Store API e não possui paginação ou autenticação, pois esses recursos não fazem parte do escopo proposto.

Os favoritos são armazenados apenas localmente no dispositivo.
