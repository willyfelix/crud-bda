# Books CRUD API 📚

Uma aplicação CRUD completa para gerenciar uma coleção de livros e autores usando MongoDB como banco de dados NoSQL.

## 📚 Tecnologias Utilizadas

- **Node.js** (v14 ou superior)
- **Express.js** - Framework web
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **express-validator** - Validação de dados
- **dotenv** - Variáveis de ambiente
- **node-fetch** - Requisições HTTP

## 🎯 Funcionalidades

### Documentos

#### Book (Livro)
- **Title** (título) - string
- **Author** (autor) - string
- **Author ID** (ID do autor) - referência ao documento Author
- **Published Year** (ano de publicação) - número
- **Genre** (gênero) - string
- **ISBN** - string, único

#### Author (Autor)
- **Name** (nome) - string
- **Birthdate** (data de nascimento) - date
- **Nationality** (nacionalidade) - string
- **Books** (livros) - array de referências a livros

### Operações CRUD

Para **Books** e **Authors**:
- ✅ **CREATE** - Adicionar novo livro/autor
- ✅ **READ** - Recuperar informações específicas
- ✅ **UPDATE** - Modificar detalhes existentes
- ✅ **DELETE** - Remover do banco de dados

### Funcionalidades Adicionais

✅ **Cascata de deleção**: Quando um autor é deletado, todos os livros associados são removidos  
✅ **Validações**: Campos obrigatórios e ISBN único  
✅ **Paginação**: Listagem paginada de livros e autores  
✅ **Busca**: Encontrar livros por título ou nome do autor  
✅ **API RESTful**: Interface completa para interação com operações CRUD  

## 🚀 Instalação e Configuração

### Pré-requisitos

1. **Node.js 14 ou superior** - [Download aqui](https://nodejs.org/)
2. **MongoDB Community Server** - [Download aqui](https://www.mongodb.com/try/download/community)

### Instalar MongoDB (Windows)

1. Baixe o MongoDB Community Server do site oficial
2. Execute o instalador e siga as instruções
3. O MongoDB será instalado como serviço do Windows

### Configurar o Projeto

1. Clone ou baixe este repositório

2. Instale as dependências:
```powershell
npm install
```

3. Configure as variáveis de ambiente:
   - Copie `.env.example` para `.env`
   - Edite os valores se necessário:
```env
MONGODB_URI=mongodb://localhost:27017/books_crud_db
PORT=3000
```

## 🎮 Como Usar

### Iniciar o Servidor

**Modo normal:**
```powershell
npm start
```

O servidor estará disponível em: `http://localhost:3000`

### Interface CLI Interativa 🖥️

**Em outro terminal**, execute a interface CLI para usar o CRUD manualmente:

```powershell
node cli.js
```

A CLI oferece um menu interativo completo com todas as operações:

**📖 AUTORES:**
- 1️⃣ Criar Autor
- 2️⃣ Listar Autores
- 3️⃣ Ver Detalhes do Autor
- 4️⃣ Atualizar Autor
- 5️⃣ Deletar Autor

**📕 LIVROS:**
- 6️⃣ Criar Livro
- 7️⃣ Listar Livros
- 8️⃣ Buscar Livros
- 9️⃣ Ver Detalhes do Livro
- 🔟 Atualizar Livro
- 1️⃣1️⃣ Deletar Livro

A interface inclui:
- ✅ Confirmações antes de deletar
- 📋 Listagens formatadas
- 🔍 Busca interativa
- ⚠️ Avisos de cascata (deletar autor remove livros)
- Campos opcionais na atualização

### Endpoints Principais

- **Raiz**: http://localhost:3000/
- **Health Check**: http://localhost:3000/health
- **Authors API**: http://localhost:3000/api/authors
- **Books API**: http://localhost:3000/api/books

## 📖 Exemplos de Uso da API

### Authors (Autores)

#### Criar um Autor
```http
POST /api/authors
Content-Type: application/json

{
  "name": "J.K. Rowling",
  "birthdate": "1965-07-31T00:00:00",
  "nationality": "British"
}
```

#### Listar Autores (com paginação)
```http
GET /api/authors?page=1&page_size=10
```

#### Buscar Autores
```http
GET /api/authors?search=Rowling
```

#### Obter Autor Específico
```http
GET /api/authors/{author_id}
```

#### Atualizar Autor
```http
PUT /api/authors/{author_id}
Content-Type: application/json

{
  "nationality": "English"
}
```

#### Deletar Autor (e todos os seus livros)
```http
DELETE /api/authors/{author_id}
```

### Books (Livros)

#### Criar um Livro
```http
POST /api/books
Content-Type: application/json

{
  "title": "Harry Potter and the Philosopher's Stone",
  "author": "J.K. Rowling",
  "author_id": "507f1f77bcf86cd799439011",
  "published_year": 1997,
  "genre": "Fantasy",
  "isbn": "978-0439708180"
}
```

#### Listar Livros (com paginação)
```http
GET /api/books?page=1&page_size=10
```

#### Buscar Livros por Título ou Autor
```http
GET /api/books?search=Harry Potter
```

#### Filtrar por Gênero
```http
GET /api/books?genre=Fantasy
```

#### Filtrar por Autor
```http
GET /api/books?author_id=507f1f77bcf86cd799439011
```

#### Obter Livro Específico
```http
GET /api/books/{book_id}
```

#### Atualizar Livro
```http
PUT /api/books/{book_id}
Content-Type: application/json

{
  "published_year": 1998
}
```

#### Deletar Livro
```http
DELETE /api/books/{book_id}
```

## 🧪 Testando com PowerShell

### Criar Autor
```powershell
$body = @{
    name = "George R.R. Martin"
    birthdate = "1948-09-20T00:00:00"
    nationality = "American"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/authors" -Method Post -Body $body -ContentType "application/json"
```

### Criar Livro
```powershell
$body = @{
    title = "A Game of Thrones"
    author = "George R.R. Martin"
    author_id = "AUTOR_ID_AQUI"
    published_year = 1996
    genre = "Fantasy"
    isbn = "978-0553103540"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/books" -Method Post -Body $body -ContentType "application/json"
```

### Listar Todos os Autores
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/authors" -Method Get
```

### Buscar Livros
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/books?search=Game" -Method Get
```

### Testando com cURL (alternativa)

```bash
# Criar autor
curl -X POST http://localhost:3000/api/authors \
  -H "Content-Type: application/json" \
  -d '{"name":"George R.R. Martin","birthdate":"1948-09-20T00:00:00","nationality":"American"}'

# Listar autores
curl http://localhost:3000/api/authors

# Criar livro
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"A Game of Thrones","author":"George R.R. Martin","author_id":"AUTOR_ID_AQUI","published_year":1996,"genre":"Fantasy","isbn":"978-0553103540"}'
```

## 🏗️ Estrutura do Projeto

```
crud/
├── src/
│   ├── config/
│   │   └── database.js        # Configuração MongoDB
│   ├── models/
│   │   ├── Author.js          # Schema Mongoose para Autor
│   │   └── Book.js            # Schema Mongoose para Livro
│   ├── routes/
│   │   ├── authors.js         # Rotas CRUD para autores
│   │   └── books.js           # Rotas CRUD para livros
│   └── server.js              # Servidor Express principal
├── cli.js                     # Interface CLI interativa
├── package.json               # Dependências Node.js
├── .env                       # Variáveis de ambiente
├── .env.example              # Exemplo de variáveis de ambiente
├── .gitignore                # Arquivos ignorados pelo Git
└── README.md                 # Esta documentação
```

## ✨ Validações Implementadas

### Books
- Campos obrigatórios não podem estar vazios
- ISBN deve ser único
- ISBN deve ter 10 ou 13 dígitos
- Ano de publicação deve estar entre 1000 e o ano atual
- Author ID deve referenciar um autor existente

### Authors
- Nome e nacionalidade não podem estar vazios
- Data de nascimento é obrigatória

## 🔒 Integridade Referencial

- Ao criar um livro, ele é automaticamente adicionado à lista de livros do autor
- Ao deletar um autor, todos os seus livros são removidos em cascata
- Ao deletar um livro, sua referência é removida da lista do autor
- Ao atualizar o autor de um livro, as referências são atualizadas em ambos os documentos

## 📊 Resposta Paginada

Todas as listagens retornam:
```json
{
  "items": [...],
  "total": 100,
  "page": 1,
  "page_size": 10,
  "total_pages": 10
}
```

## ❗ Tratamento de Erros

A API retorna códigos HTTP apropriados:
- `200` - Sucesso
- `201` - Criado com sucesso
- `204` - Deletado com sucesso
- `400` - Requisição inválida (dados incorretos)
- `404` - Recurso não encontrado
- `503` - Serviço indisponível (problema com banco de dados)

## 🛠️ Desenvolvimento

Para modificar ou estender a aplicação:

1. **Modelos**: `src/models/` - Schemas Mongoose para Author e Book
2. **Rotas de Autores**: `src/routes/authors.js` - Todas as operações CRUD para autores
3. **Rotas de Livros**: `src/routes/books.js` - Todas as operações CRUD para livros
4. **Configuração do Banco**: `src/config/database.js` - Conexão MongoDB
5. **Servidor Principal**: `src/server.js` - Configuração Express e inicialização

### Características Técnicas

- **ES Modules**: Usando `import/export` moderno do JavaScript
- **Validações**: express-validator para validação robusta de entrada
- **Mongoose ODM**: Schemas tipados e validações integradas
- **Error Handling**: Tratamento centralizado de erros
- **Logging**: Log de requisições para debugging
- **CLI Interativa**: Interface de linha de comando para operações manuais
- **Compatibilidade**: Node.js 14+ com dependências ajustadas

## 📝 Licença

Este projeto foi criado para fins educacionais.

## 🤝 Contribuindo

Sinta-se livre para fazer fork, modificar e melhorar este projeto!

---

**Desenvolvido com Node.js, Express.js e MongoDB** 💚 🚀 🍃
