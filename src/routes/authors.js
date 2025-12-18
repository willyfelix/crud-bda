import express from 'express';
import Author from '../models/Author.js';
import Book from '../models/Book.js';

const router = express.Router();

// ==================== CRIAR AUTOR ====================
// POST /api/authors
router.post('/', async (req, res) => {
  try {
    // Pega os dados enviados pelo usuário
    const { name, birthdate, nationality } = req.body;
    
    // Validação simples
    if (!name || !birthdate || !nationality) {
      return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    
    // Cria um novo autor
    const novoAutor = new Author({
      name,
      birthdate,
      nationality
    });
    
    // Salva no banco de dados
    await novoAutor.save();
    
    // Retorna o autor criado
    res.status(201).json(novoAutor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ==================== LISTAR AUTORES ====================
// GET /api/authors
router.get('/', async (req, res) => {
  try {
    // Pega os parâmetros de paginação (se tiver)
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.page_size) || 10;
    const search = req.query.search || '';
    
    // Monta o filtro de busca (se tiver texto para buscar)
    let filtro = {};
    if (search) {
      filtro.name = { $regex: search, $options: 'i' }; // Busca case-insensitive
    }
    
    // Conta quantos autores existem
    const total = await Author.countDocuments(filtro);
    
    // Calcula quantos pular (para paginação)
    const pular = (page - 1) * pageSize;
    const totalPaginas = Math.ceil(total / pageSize) || 1;
    
    // Busca os autores no banco
    const autores = await Author.find(filtro)
      .skip(pular)
      .limit(pageSize)
      .populate('books', 'title isbn');  // Traz também os livros
    
    // Retorna a lista
    res.json({
      items: autores,
      total,
      page,
      page_size: pageSize,
      total_pages: totalPaginas
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== VER UM AUTOR ESPECÍFICO ====================
// GET /api/authors/:id
router.get('/:id', async (req, res) => {
  try {
    // Busca o autor pelo ID
    const autor = await Author.findById(req.params.id)
      .populate('books', 'title isbn published_year');
    
    // Se não encontrou
    if (!autor) {
      return res.status(404).json({ error: 'Autor não encontrado' });
    }
    
    // Retorna o autor
    res.json(autor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== ATUALIZAR AUTOR ====================
// PUT /api/authors/:id
router.put('/:id', async (req, res) => {
  try {
    // Pega os dados para atualizar
    const { name, birthdate, nationality } = req.body;
    
    // Monta o objeto com os campos que foram enviados
    const atualizacoes = {};
    if (name) atualizacoes.name = name;
    if (birthdate) atualizacoes.birthdate = birthdate;
    if (nationality) atualizacoes.nationality = nationality;
    
    // Atualiza o autor
    const autorAtualizado = await Author.findByIdAndUpdate(
      req.params.id,
      atualizacoes,
      { new: true }  // Retorna o documento atualizado
    );
    
    // Se não encontrou
    if (!autorAtualizado) {
      return res.status(404).json({ error: 'Autor não encontrado' });
    }
    
    // Retorna o autor atualizado
    res.json(autorAtualizado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ==================== DELETAR AUTOR ====================
// DELETE /api/authors/:id
// ATENÇÃO: Isso também deleta TODOS os livros do autor!
router.delete('/:id', async (req, res) => {
  try {
    // Busca o autor
    const autor = await Author.findById(req.params.id);
    
    // Se não encontrou
    if (!autor) {
      return res.status(404).json({ error: 'Autor não encontrado' });
    }
    
    // IMPORTANTE: Deleta todos os livros do autor primeiro
    await Book.deleteMany({ author_id: req.params.id });
    
    // Depois deleta o autor
    await Author.findByIdAndDelete(req.params.id);
    
    // Retorna sucesso
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
