import express from 'express';
import Book from '../models/Book.js';
import Author from '../models/Author.js';

const router = express.Router();

// ==================== CRIAR LIVRO ====================
// POST /api/books
router.post('/', async (req, res) => {
  try {
    // Pega os dados enviados
    const { title, author, author_id, published_year, genre, isbn } = req.body;
    
    // Validação simples
    if (!title || !author || !author_id || !published_year || !genre || !isbn) {
      return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    
    // Verifica se o autor existe
    const autorExiste = await Author.findById(author_id);
    if (!autorExiste) {
      return res.status(404).json({ error: 'Autor não encontrado' });
    }
    
    // Cria o livro
    const novoLivro = new Book({
      title,
      author,
      author_id,
      published_year,
      genre,
      isbn
    });
    
    // Salva o livro
    await novoLivro.save();
    
    // Adiciona o livro na lista do autor
    autorExiste.books.push(novoLivro._id);
    await autorExiste.save();
    
    // Retorna o livro criado
    res.status(201).json(novoLivro);
  } catch (error) {
    // Se o ISBN já existe
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Já existe um livro com este ISBN' });
    }
    res.status(400).json({ error: error.message });
  }
});

// ==================== LISTAR LIVROS ====================
// GET /api/books
router.get('/', async (req, res) => {
  try {
    // Pega os parâmetros
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.page_size) || 10;
    const search = req.query.search || '';
    const genre = req.query.genre || '';
    const authorId = req.query.author_id || '';
    
    // Monta o filtro
    let filtro = {};
    
    // Se tiver busca, procura no título OU no autor
    if (search) {
      filtro.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Se filtrar por gênero
    if (genre) {
      filtro.genre = { $regex: genre, $options: 'i' };
    }
    
    // Se filtrar por autor
    if (authorId) {
      filtro.author_id = authorId;
    }
    
    // Conta quantos livros existem
    const total = await Book.countDocuments(filtro);
    
    // Calcula a paginação
    const pular = (page - 1) * pageSize;
    const totalPaginas = Math.ceil(total / pageSize) || 1;
    
    // Busca os livros
    const livros = await Book.find(filtro)
      .skip(pular)
      .limit(pageSize)
      .populate('author_id', 'name nationality');  // Traz info do autor
    
    // Retorna a lista
    res.json({
      items: livros,
      total,
      page,
      page_size: pageSize,
      total_pages: totalPaginas
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== VER UM LIVRO ESPECÍFICO ====================
// GET /api/books/:id
router.get('/:id', async (req, res) => {
  try {
    // Busca o livro pelo ID
    const livro = await Book.findById(req.params.id)
      .populate('author_id', 'name birthdate nationality');
    
    // Se não encontrou
    if (!livro) {
      return res.status(404).json({ error: 'Livro não encontrado' });
    }
    
    // Retorna o livro
    res.json(livro);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== ATUALIZAR LIVRO ====================
// PUT /api/books/:id
router.put('/:id', async (req, res) => {
  try {
    // Pega os dados para atualizar
    const { title, published_year, genre, author_id } = req.body;
    
    // Busca o livro atual
    const livroAtual = await Book.findById(req.params.id);
    if (!livroAtual) {
      return res.status(404).json({ error: 'Livro não encontrado' });
    }
    
    // Se está mudando o autor
    if (author_id && author_id !== livroAtual.author_id.toString()) {
      // Verifica se o novo autor existe
      const novoAutor = await Author.findById(author_id);
      if (!novoAutor) {
        return res.status(404).json({ error: 'Novo autor não encontrado' });
      }
      
      // Remove o livro do autor antigo
      await Author.findByIdAndUpdate(
        livroAtual.author_id,
        { $pull: { books: req.params.id } }
      );
      
      // Adiciona o livro no novo autor
      novoAutor.books.push(req.params.id);
      await novoAutor.save();
    }
    
    // Monta o objeto de atualização
    const atualizacoes = {};
    if (title) atualizacoes.title = title;
    if (published_year) atualizacoes.published_year = published_year;
    if (genre) atualizacoes.genre = genre;
    if (author_id) atualizacoes.author_id = author_id;
    
    // Atualiza o livro
    const livroAtualizado = await Book.findByIdAndUpdate(
      req.params.id,
      atualizacoes,
      { new: true }  // Retorna o documento atualizado
    );
    
    // Retorna o livro atualizado
    res.json(livroAtualizado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ==================== DELETAR LIVRO ====================
// DELETE /api/books/:id
router.delete('/:id', async (req, res) => {
  try {
    // Busca o livro
    const livro = await Book.findById(req.params.id);
    
    // Se não encontrou
    if (!livro) {
      return res.status(404).json({ error: 'Livro não encontrado' });
    }
    
    // Remove o livro da lista do autor
    await Author.findByIdAndUpdate(
      livro.author_id,
      { $pull: { books: req.params.id } }
    );
    
    // Deleta o livro
    await Book.findByIdAndDelete(req.params.id);
    
    // Retorna sucesso
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
