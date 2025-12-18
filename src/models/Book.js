import mongoose from 'mongoose';

// Define como um Livro é estruturado no banco de dados
const bookSchema = new mongoose.Schema({
  // Título do livro (obrigatório)
  title: {
    type: String,
    required: true,
    trim: true  // Remove espaços extras
  },
  
  // Nome do autor (texto simples)
  author: {
    type: String,
    required: true,
    trim: true
  },
  
  // ID do autor (referência para o documento Author)
  author_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Author',
    required: true
  },
  
  // Ano de publicação
  published_year: {
    type: Number,
    required: true,
    min: 1000,  // Ano mínimo
    max: new Date().getFullYear()  // Não pode ser no futuro
  },
  
  // Gênero do livro (ex: Fantasia, Romance, etc)
  genre: {
    type: String,
    required: true,
    trim: true
  },
  
  // ISBN (código único do livro)
  isbn: {
    type: String,
    required: true,
    unique: true,  // Não pode ter dois livros com mesmo ISBN
    trim: true
  }
}, {
  timestamps: true  // Adiciona createdAt e updatedAt automaticamente
});

// Índices para buscar mais rápido
bookSchema.index({ title: 'text', author: 'text' });
bookSchema.index({ genre: 1 });
bookSchema.index({ author_id: 1 });

// Cria o modelo Book baseado no schema
const Book = mongoose.model('Book', bookSchema);

export default Book;
