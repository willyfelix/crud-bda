import fetch from 'node-fetch';
import readline from 'readline';

const API_URL = 'http://localhost:3000/api';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (prompt) => {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
};

const clearScreen = () => {
  console.clear();
};

const showMenu = () => {
  console.log('\n╔══════════════════════════════════════╗');
  console.log('║     📚 BOOKS CRUD - MENU             ║');
  console.log('╚══════════════════════════════════════╝');
  console.log('\n📖 AUTORES:');
  console.log('  1. Criar Autor');
  console.log('  2. Listar Autores');
  console.log('  3. Ver Detalhes do Autor');
  console.log('  4. Atualizar Autor');
  console.log('  5. Deletar Autor');
  console.log('\n📕 LIVROS:');
  console.log('  6. Criar Livro');
  console.log('  7. Listar Livros');
  console.log('  8. Buscar Livros');
  console.log('  9. Ver Detalhes do Livro');
  console.log('  10. Atualizar Livro');
  console.log('  11. Deletar Livro');
  console.log('\n  0. Sair');
  console.log('\n════════════════════════════════════════\n');
};

// ========== FUNÇÕES DE AUTORES ==========

const criarAutor = async () => {
  console.log('\n📝 CRIAR NOVO AUTOR\n');
  
  const nome = await question('Nome: ');
  const dataNascimento = await question('Data de Nascimento (YYYY-MM-DD): ');
  const nacionalidade = await question('Nacionalidade: ');
  
  try {
    const response = await fetch(`${API_URL}/authors`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: nome,
        birthdate: `${dataNascimento}T00:00:00`,
        nationality: nacionalidade
      })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('\n✅ Autor criado com sucesso!');
      console.log(`ID: ${data._id}`);
      console.log(`Nome: ${data.name}`);
    } else {
      console.log('\n❌ Erro:', data.error || data.errors);
    }
  } catch (error) {
    console.log('\n❌ Erro de conexão:', error.message);
  }
  
  await question('\nPressione ENTER para continuar...');
};

const listarAutores = async () => {
  console.log('\n📋 LISTA DE AUTORES\n');
  
  try {
    const response = await fetch(`${API_URL}/authors`);
    const data = await response.json();
    
    if (data.items && data.items.length > 0) {
      console.log(`Total: ${data.total} autor(es)\n`);
      data.items.forEach((autor, index) => {
        console.log(`${index + 1}. ${autor.name}`);
        console.log(`   ID: ${autor._id}`);
        console.log(`   Nacionalidade: ${autor.nationality}`);
        console.log(`   Livros: ${autor.books.length}`);
        console.log('');
      });
    } else {
      console.log('Nenhum autor encontrado.');
    }
  } catch (error) {
    console.log('\n❌ Erro:', error.message);
  }
  
  await question('\nPressione ENTER para continuar...');
};

const verAutor = async () => {
  console.log('\n🔍 VER DETALHES DO AUTOR\n');
  
  const id = await question('ID do Autor: ');
  
  try {
    const response = await fetch(`${API_URL}/authors/${id}`);
    const data = await response.json();
    
    if (response.ok) {
      console.log('\n📖 INFORMAÇÕES:');
      console.log(`Nome: ${data.name}`);
      console.log(`Data de Nascimento: ${new Date(data.birthdate).toLocaleDateString()}`);
      console.log(`Idade: ${data.age} anos`);
      console.log(`Nacionalidade: ${data.nationality}`);
      console.log(`\nLivros (${data.books.length}):`);
      data.books.forEach((book, index) => {
        console.log(`  ${index + 1}. ${book.title} (${book.published_year})`);
      });
    } else {
      console.log('\n❌ Erro:', data.error);
    }
  } catch (error) {
    console.log('\n❌ Erro:', error.message);
  }
  
  await question('\nPressione ENTER para continuar...');
};

const atualizarAutor = async () => {
  console.log('\n✏️  ATUALIZAR AUTOR\n');
  
  const id = await question('ID do Autor: ');
  console.log('\nDeixe em branco para não alterar o campo\n');
  
  const nome = await question('Novo Nome: ');
  const nacionalidade = await question('Nova Nacionalidade: ');
  
  const updates = {};
  if (nome) updates.name = nome;
  if (nacionalidade) updates.nationality = nacionalidade;
  
  if (Object.keys(updates).length === 0) {
    console.log('\n⚠️  Nenhuma alteração feita.');
    await question('\nPressione ENTER para continuar...');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/authors/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('\n✅ Autor atualizado com sucesso!');
    } else {
      console.log('\n❌ Erro:', data.error);
    }
  } catch (error) {
    console.log('\n❌ Erro:', error.message);
  }
  
  await question('\nPressione ENTER para continuar...');
};

const deletarAutor = async () => {
  console.log('\n🗑️  DELETAR AUTOR\n');
  console.log('⚠️  ATENÇÃO: Isso também deletará todos os livros do autor!\n');
  
  const id = await question('ID do Autor: ');
  const confirma = await question('Tem certeza? (sim/não): ');
  
  if (confirma.toLowerCase() !== 'sim') {
    console.log('\nOperação cancelada.');
    await question('\nPressione ENTER para continuar...');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/authors/${id}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      console.log('\n✅ Autor e seus livros deletados com sucesso!');
    } else {
      const data = await response.json();
      console.log('\n❌ Erro:', data.error);
    }
  } catch (error) {
    console.log('\n❌ Erro:', error.message);
  }
  
  await question('\nPressione ENTER para continuar...');
};

// ========== FUNÇÕES DE LIVROS ==========

const criarLivro = async () => {
  console.log('\n📝 CRIAR NOVO LIVRO\n');
  
  const titulo = await question('Título: ');
  const autor = await question('Nome do Autor: ');
  const autorId = await question('ID do Autor: ');
  const ano = await question('Ano de Publicação: ');
  const genero = await question('Gênero: ');
  const isbn = await question('ISBN: ');
  
  try {
    const response = await fetch(`${API_URL}/books`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: titulo,
        author: autor,
        author_id: autorId,
        published_year: parseInt(ano),
        genre: genero,
        isbn: isbn
      })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('\n✅ Livro criado com sucesso!');
      console.log(`ID: ${data._id}`);
      console.log(`Título: ${data.title}`);
    } else {
      console.log('\n❌ Erro:', data.error || data.errors);
    }
  } catch (error) {
    console.log('\n❌ Erro:', error.message);
  }
  
  await question('\nPressione ENTER para continuar...');
};

const listarLivros = async () => {
  console.log('\n📋 LISTA DE LIVROS\n');
  
  try {
    const response = await fetch(`${API_URL}/books`);
    const data = await response.json();
    
    if (data.items && data.items.length > 0) {
      console.log(`Total: ${data.total} livro(s)\n`);
      data.items.forEach((livro, index) => {
        console.log(`${index + 1}. ${livro.title}`);
        console.log(`   ID: ${livro._id}`);
        console.log(`   Autor: ${livro.author}`);
        console.log(`   Gênero: ${livro.genre} | Ano: ${livro.published_year}`);
        console.log(`   ISBN: ${livro.isbn}`);
        console.log('');
      });
    } else {
      console.log('Nenhum livro encontrado.');
    }
  } catch (error) {
    console.log('\n❌ Erro:', error.message);
  }
  
  await question('\nPressione ENTER para continuar...');
};

const buscarLivros = async () => {
  console.log('\n🔍 BUSCAR LIVROS\n');
  
  const termo = await question('Buscar por (título ou autor): ');
  
  try {
    const response = await fetch(`${API_URL}/books?search=${encodeURIComponent(termo)}`);
    const data = await response.json();
    
    if (data.items && data.items.length > 0) {
      console.log(`\nEncontrados: ${data.total} livro(s)\n`);
      data.items.forEach((livro, index) => {
        console.log(`${index + 1}. ${livro.title}`);
        console.log(`   ID: ${livro._id}`);
        console.log(`   Autor: ${livro.author}`);
        console.log('');
      });
    } else {
      console.log('\nNenhum livro encontrado.');
    }
  } catch (error) {
    console.log('\n❌ Erro:', error.message);
  }
  
  await question('\nPressione ENTER para continuar...');
};

const verLivro = async () => {
  console.log('\n🔍 VER DETALHES DO LIVRO\n');
  
  const id = await question('ID do Livro: ');
  
  try {
    const response = await fetch(`${API_URL}/books/${id}`);
    const data = await response.json();
    
    if (response.ok) {
      console.log('\n📖 INFORMAÇÕES:');
      console.log(`Título: ${data.title}`);
      console.log(`Autor: ${data.author}`);
      console.log(`Ano: ${data.published_year}`);
      console.log(`Gênero: ${data.genre}`);
      console.log(`ISBN: ${data.isbn}`);
      if (data.author_id) {
        console.log(`\nAutor (Detalhes):`);
        console.log(`  Nome: ${data.author_id.name}`);
        console.log(`  Nacionalidade: ${data.author_id.nationality}`);
      }
    } else {
      console.log('\n❌ Erro:', data.error);
    }
  } catch (error) {
    console.log('\n❌ Erro:', error.message);
  }
  
  await question('\nPressione ENTER para continuar...');
};

const atualizarLivro = async () => {
  console.log('\n✏️  ATUALIZAR LIVRO\n');
  
  const id = await question('ID do Livro: ');
  console.log('\nDeixe em branco para não alterar o campo\n');
  
  const titulo = await question('Novo Título: ');
  const ano = await question('Novo Ano: ');
  const genero = await question('Novo Gênero: ');
  
  const updates = {};
  if (titulo) updates.title = titulo;
  if (ano) updates.published_year = parseInt(ano);
  if (genero) updates.genre = genero;
  
  if (Object.keys(updates).length === 0) {
    console.log('\n⚠️  Nenhuma alteração feita.');
    await question('\nPressione ENTER para continuar...');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/books/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('\n✅ Livro atualizado com sucesso!');
    } else {
      console.log('\n❌ Erro:', data.error);
    }
  } catch (error) {
    console.log('\n❌ Erro:', error.message);
  }
  
  await question('\nPressione ENTER para continuar...');
};

const deletarLivro = async () => {
  console.log('\n🗑️  DELETAR LIVRO\n');
  
  const id = await question('ID do Livro: ');
  const confirma = await question('Tem certeza? (sim/não): ');
  
  if (confirma.toLowerCase() !== 'sim') {
    console.log('\nOperação cancelada.');
    await question('\nPressione ENTER para continuar...');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/books/${id}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      console.log('\n✅ Livro deletado com sucesso!');
    } else {
      const data = await response.json();
      console.log('\n❌ Erro:', data.error);
    }
  } catch (error) {
    console.log('\n❌ Erro:', error.message);
  }
  
  await question('\nPressione ENTER para continuar...');
};

// ========== MENU PRINCIPAL ==========

const main = async () => {
  let running = true;
  
  while (running) {
    clearScreen();
    showMenu();
    
    const opcao = await question('Escolha uma opção: ');
    
    switch (opcao) {
      case '1':
        await criarAutor();
        break;
      case '2':
        await listarAutores();
        break;
      case '3':
        await verAutor();
        break;
      case '4':
        await atualizarAutor();
        break;
      case '5':
        await deletarAutor();
        break;
      case '6':
        await criarLivro();
        break;
      case '7':
        await listarLivros();
        break;
      case '8':
        await buscarLivros();
        break;
      case '9':
        await verLivro();
        break;
      case '10':
        await atualizarLivro();
        break;
      case '11':
        await deletarLivro();
        break;
      case '0':
        console.log('\n👋 Até logo!\n');
        running = false;
        break;
      default:
        console.log('\n❌ Opção inválida!');
        await question('\nPressione ENTER para continuar...');
    }
  }
  
  rl.close();
  process.exit(0);
};

// Iniciar aplicação
main();
