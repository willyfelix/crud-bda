import mongoose from 'mongoose';

// Define como um Autor é estruturado no banco de dados
const authorSchema = new mongoose.Schema({
  // Nome do autor (obrigatório)
  name: {
    type: String,
    required: true,
    trim: true  // Remove espaços extras
  },
  
  // Data de nascimento (obrigatória)
  birthdate: {
    type: Date,
    required: true
  },
  
  // Nacionalidade (obrigatória)
  nationality: {
    type: String,
    required: true,
    trim: true
  },
  
  // Lista de livros do autor (referência para os livros)
  books: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book'
  }]
}, {
  timestamps: true  // Adiciona createdAt e updatedAt automaticamente
});

// Calcula a idade do autor automaticamente
authorSchema.virtual('age').get(function() {
  const hoje = new Date();
  const nascimento = new Date(this.birthdate);
  let idade = hoje.getFullYear() - nascimento.getFullYear();
  
  // Ajusta se ainda não fez aniversário este ano
  const mesAtual = hoje.getMonth();
  const mesNascimento = nascimento.getMonth();
  if (mesAtual < mesNascimento || (mesAtual === mesNascimento && hoje.getDate() < nascimento.getDate())) {
    idade--;
  }
  
  return idade;
});

// Cria o modelo Author baseado no schema
const Author = mongoose.model('Author', authorSchema);

export default Author;
