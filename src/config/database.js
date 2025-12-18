// Importa as bibliotecas necessárias
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Carrega as variáveis do arquivo .env
dotenv.config();

// Pega a URL do MongoDB (se não tiver no .env, usa o padrão)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/books_crud_db';

// Função para conectar no banco de dados
export const connectDatabase = async () => {
  try {
    // Tenta conectar no MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      useCreateIndex: true,
      useFindAndModify: false
    });
    
    console.log('✅ Conectado ao MongoDB com sucesso!');
    console.log(`📊 Banco de dados: ${mongoose.connection.name}`);
  } catch (error) {
    // Se der erro, mostra a mensagem
    console.error('❌ Erro ao conectar no MongoDB:', error.message);
    console.error('💡 Verifique se o MongoDB está rodando');
    process.exit(1); // Encerra o programa
  }
};
