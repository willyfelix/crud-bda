// Importa as bibliotecas e arquivos necessários
import express from 'express';
import { connectDatabase } from './config/database.js';
import authorsRouter from './routes/authors.js';
import booksRouter from './routes/books.js';

// Cria a aplicação Express
const app = express();
const PORT = process.env.PORT || 3000;

// Configurações do Express (middlewares)
app.use(express.json());  // Para entender JSON no body das requisições

// Middleware que loga todas as requisições
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();  // Continua para a próxima função
});

// ==================== ROTAS ====================

// Rotas da API
app.use('/api/authors', authorsRouter);
app.use('/api/books', booksRouter);

// ==================== INICIAR SERVIDOR ====================
const startServer = async () => {
  try {
    // 1. Conecta no banco de dados
    await connectDatabase();
    
    // 2. Inicia o servidor
    app.listen(PORT, () => {
      console.log(`\n🚀 Servidor rodando na porta ${PORT}`);
      console.log(`📚 /api/authors | 📕 /api/books\n`);
    });
  } catch (error) {
    console.error('Erro ao iniciar servidor:', error);
    process.exit(1);
  }
};



// Inicia tudo!
startServer();
