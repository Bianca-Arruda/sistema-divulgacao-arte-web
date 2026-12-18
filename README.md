# Sistema de Divulgação de Arte

Aplicação web desenvolvida para aproximar artistas e patrocinadores, permitindo a divulgação de obras de arte e o registro de interesses de patrocínio e aquisição.

## Sobre o projeto

O sistema foi desenvolvido como parte da disciplina de Linguagem de Programação III. A aplicação permite que artistas cadastrem e administrem suas obras, enquanto patrocinadores podem consultar o catálogo e registrar preferências de interesse.

O projeto conta com autenticação de usuários e funcionalidades diferentes de acordo com o perfil cadastrado.

## Funcionalidades

### Usuários
- Cadastro de usuários.
- Autenticação por CPF e senha.
- Recuperação de acesso por pergunta de segurança.
- Atualização de dados pessoais e preferências de interface.
- Controle de acesso conforme o perfil.

### Artistas
- Cadastro e atualização de perfil.
- Cadastro, edição e exclusão de obras de arte.
- Consulta das próprias obras.
- Visualização das preferências registradas por patrocinadores.
- Consulta de patrocinadores.

### Patrocinadores
- Cadastro e atualização de perfil.
- Consulta de artistas e obras disponíveis.
- Pesquisa de obras por técnica.
- Cadastro e remoção de preferências.
- Consulta das preferências registradas.

## Tecnologias utilizadas

**Front-end**
- React
- JavaScript
- JSX
- CSS

**Back-end**
- Node.js
- TypeScript
- Express
- TypeORM
- JSON Web Token (JWT)
- Bcrypt

**Banco de dados**
- MySQL

## Organização do projeto

O projeto está dividido em duas aplicações:

| Diretório | Descrição |
|---|---|
| `front-end/` | Interface web e interação com os usuários. |
| `back-end/` | API responsável pelas regras de negócio, autenticação e acesso ao banco de dados. |
| `docs/` | Capturas de tela e documentação do projeto. |

### Back-end

O código está organizado em:

- `entidades/`: modelos e relacionamentos das entidades do banco de dados.
- `middlewares/`: autenticação, verificação de perfil e validação de acesso.
- `rotas/`: definição dos endpoints da API.
- `serviços/`: operações de cadastro, consulta, alteração e exclusão.
- `servidor.ts`: configuração e inicialização do servidor.

### Front-end

O código está organizado em:

- `componentes/`: componentes reutilizáveis da interface.
- `contextos/`: gerenciamento de informações dos usuários, artistas e patrocinadores.
- `páginas/`: telas e funcionalidades da aplicação.
- `rotas/`: configuração da navegação.
- `serviços/`: comunicação com a API.
- `utilitários/`: validações, máscaras, estilos e funções auxiliares.

## Telas do sistema com dados fictícios

### Página inicial

![Página inicial](docs/imagens/tela-inicial.png)

### Login

![Login](docs/imagens/login.png)

### Cadastro de usuário

![Cadastro de usuário](docs/imagens/cadastro-usuario.png)

### Recuperação de acesso à conta

![Login](docs/imagens/recuperacao-acesso.png)

### Área do artista

![Painel obras do artista](docs/imagens/painel-artista.png)

### Cadastro de obras de arte

![Cadastro de obras](docs/imagens/cadastro-obra.png)

### Cadastro de preferências

![Cadastro de preferências](docs/imagens/cadastro-preferencia.png)

### Pesquisa de obras

![Pesquisa de obras](docs/imagens/painel-patrocinador.png)

## Como executar

### Pré-requisitos

- Node.js
- Yarn
- MySQL

### Back-end

1. Acesse o diretório:

   ```bash
   cd back-end
   ```

2. Instale as dependências:

   ```bash
   yarn install
   ```

3. Crie o arquivo `.env` com base no `.env.example` e configure os dados de conexão com o MySQL e as chaves necessárias.

4. Configure o banco de dados de acordo com as definições do projeto.

5. Execute o comando de inicialização definido no `package.json`.

### Front-end

1. Em outro terminal, acesse o diretório:

   ```bash
   cd front-end
   ```

2. Instale as dependências:

   ```bash
   yarn install
   ```

3. Configure o arquivo `.env` com base no `.env.example`.

4. Execute o comando de inicialização definido no `package.json`.

## Observações

O front-end e o back-end precisam estar configurados para se comunicar corretamente. Também é necessário que o banco de dados MySQL esteja disponível e com as configurações de conexão correspondentes.