// Como rodar:
//   1. npm init -y
//   2. npm install --save-dev jest
//   3. npx jest doguito.test.js

let clientes = []
let pets = []
let produtos = []
let carrinho = []

function criarCliente(nome, email, vip = false) {
  if (nome === "") return { erro: "Nome inválido" }
  if (!email.includes("@")) return { erro: "Email inválido" }
  const cliente = { nome, email, vip }
  clientes.push(cliente)
  return cliente
}

function cadastrarPet(nome, tipo, idade) {
  if (nome === "") return { erro: "Pet precisa de nome" }
  if (!tipo || tipo === "") return { erro: "Pet precisa de tipo" }
  if (isNaN(idade) || idade < 0) return { erro: "Idade inválida" }
  const pet = { nome, tipo, idade }
  pets.push(pet)
  return pet
}

function criarProduto(nome, preco) {
  if (preco <= 0) return { erro: "Preço inválido" }
  if (preco < 0) return { erro: "Preço inválido" }
  const produto = { nome, preco }
  produtos.push(produto)
  return produto
}

function adicionarCarrinho(produto) {
  if (!produto || produto.preco === 0) return { erro: "Produto com preço zero não permitido" }
  carrinho.push(produto)
  return carrinho
}

function removerCarrinho() {
  carrinho.shift()
  return carrinho
}

function calcularTotal(clienteVip = false) {
  let total = 0
  carrinho.forEach(p => { total += p.preco })

  if (clienteVip) {
    total *= 0.85 // 15% de desconto VIP
  } else if (total > 100) {
    total *= 0.9  // 10% de desconto acima de R$100
  }

  return parseFloat(total.toFixed(2))
}

function finalizarCompra() {
  const total = calcularTotal()
  carrinho = []
  return total
}

// RESET antes de cada teste
beforeEach(() => {
  clientes = []
  pets = []
  produtos = []
  carrinho = []
})

describe("Testes de Cliente", () => {

  // Teste 1
  test("1. Deve permitir criar cliente com nome válido", () => {
    const resultado = criarCliente("João Silva", "joao@email.com")
    expect(resultado.nome).toBe("João Silva")
    expect(clientes).toHaveLength(1)
  })

  // Teste 2
  test("2. Não deve permitir cliente com nome vazio", () => {
    const resultado = criarCliente("", "joao@email.com")
    expect(resultado.erro).toBe("Nome inválido")
    expect(clientes).toHaveLength(0)
  })

  // Teste 3
  test("3. Deve permitir cadastrar cliente com email válido", () => {
    const resultado = criarCliente("Maria", "maria@petshop.com")
    expect(resultado.email).toBe("maria@petshop.com")
  })

  // Teste 4
  test("4. Não deve permitir email inválido (sem @)", () => {
    const resultado = criarCliente("Maria", "mariasemarrobaemail.com")
    expect(resultado.erro).toBe("Email inválido")
    expect(clientes).toHaveLength(0)
  })

  // Teste 5
  test("5. Deve permitir marcar cliente como VIP", () => {
    const resultado = criarCliente("Carlos VIP", "carlos@vip.com", true)
    expect(resultado.vip).toBe(true)
  })

})

describe("Testes de Pet", () => {

  // Teste 6
  test("6. Deve permitir cadastrar um pet", () => {
    const resultado = cadastrarPet("Rex", "Cachorro", 3)
    expect(resultado.nome).toBe("Rex")
    expect(pets).toHaveLength(1)
  })

  // Teste 7
  test("7. Pet deve possuir nome obrigatório", () => {
    const resultado = cadastrarPet("", "Gato", 2)
    expect(resultado.erro).toBe("Pet precisa de nome")
    expect(pets).toHaveLength(0)
  })

  // Teste 8
  test("8. Pet deve possuir tipo (cachorro, gato, etc)", () => {
    const resultado = cadastrarPet("Gatinho", "Gato", 1)
    expect(resultado.tipo).toBe("Gato")
  })

  // Teste 9
  test("9. Pet deve possuir idade válida (número)", () => {
    const resultadoValido = cadastrarPet("xaninha", "Messias", 5)
    expect(resultadoValido.idade).toBe(5)

    const resultadoInvalido = cadastrarPet("xaninha", "Messias", NaN)
    expect(resultadoInvalido.erro).toBe("Idade inválida")
  })

})

describe("Testes de Produto", () => {

  // Teste 10
  test("10. Deve permitir criar produto com nome", () => {
    const resultado = criarProduto("Ração Premium", 49.90)
    expect(resultado.nome).toBe("Ração Premium")
    expect(produtos).toHaveLength(1)
  })

  // Teste 11
  test("11. Produto deve possuir preço maior que zero", () => {
    const resultado = criarProduto("Brinquedo", 0)
    expect(resultado.erro).toBe("Preço inválido")
  })

  // Teste 12
  test("12. Produto não pode possuir preço negativo", () => {
    const resultado = criarProduto("Coleira", -10)
    expect(resultado.erro).toBe("Preço inválido")
    expect(produtos).toHaveLength(0)
  })

  // Teste 13
  test("13. Produto deve aparecer na lista de produtos cadastrados", () => {
    criarProduto("Shampoo Pet", 29.90)
    criarProduto("Escova", 15.00)
    expect(produtos).toHaveLength(2)
    expect(produtos[0].nome).toBe("Shampoo Pet")
    expect(produtos[1].nome).toBe("Escova")
  })

})

describe("Testes de Carrinho", () => {

  // Teste 14
  test("14. Deve permitir adicionar produto ao carrinho", () => {
    const produto = { nome: "Ração", preco: 50 }
    adicionarCarrinho(produto)
    expect(carrinho).toHaveLength(1)
    expect(carrinho[0].nome).toBe("Ração")
  })

  // Teste 15
  test("15. Deve permitir remover produto do carrinho", () => {
    carrinho.push({ nome: "Ração", preco: 50 })
    carrinho.push({ nome: "Brinquedo", preco: 20 })
    removerCarrinho()
    expect(carrinho).toHaveLength(1)
    expect(carrinho[0].nome).toBe("Brinquedo")
  })

  // Teste 16
  test("16. Carrinho deve listar todos os produtos adicionados", () => {
    adicionarCarrinho({ nome: "Ração", preco: 50 })
    adicionarCarrinho({ nome: "Coleira", preco: 30 })
    adicionarCarrinho({ nome: "Brinquedo", preco: 20 })
    expect(carrinho).toHaveLength(3)
  })

  // Teste 17
  test("17. Carrinho deve calcular o valor total da compra", () => {
    adicionarCarrinho({ nome: "Ração", preco: 50 })
    adicionarCarrinho({ nome: "Coleira", preco: 30 })
    const total = calcularTotal()
    expect(total).toBe(80)
  })

})

describe("Testes de Regras de Negócio", () => {

  // Teste 18
  test("18. Compra acima de R$100 deve aplicar desconto de 10%", () => {
    adicionarCarrinho({ nome: "Ração", preco: 80 })
    adicionarCarrinho({ nome: "Shampoo", preco: 40 })
    const total = calcularTotal()
    expect(total).toBe(108)
  })

  // Teste 19
  test("19. Cliente VIP deve receber desconto de 15%", () => {
    adicionarCarrinho({ nome: "Ração", preco: 80 })
    adicionarCarrinho({ nome: "Shampoo", preco: 40 })
    const total = calcularTotal(true)
    expect(total).toBe(102)
  })

  // Teste 20
  test("20. Carrinho não deve aceitar produto com preço igual a zero", () => {
    const resultado = adicionarCarrinho({ nome: "Brinde", preco: 0 })
    expect(resultado.erro).toBe("Produto com preço zero não permitido")
    expect(carrinho).toHaveLength(0)
  })

})

describe("Outros Testes", () => {

  // Teste 21
  test("21. Carrinho vazio deve retornar total igual a 0", () => {
    const total = calcularTotal()
    expect(total).toBe(0)
  })

  // Teste 22
  test("22. Ao finalizar compra o carrinho deve ser limpo", () => {
    adicionarCarrinho({ nome: "Ração", preco: 50 })
    adicionarCarrinho({ nome: "Coleira", preco: 30 })
    expect(carrinho).toHaveLength(2)
    finalizarCompra()
    expect(carrinho).toHaveLength(0)
  })

  // Teste 23 - Carrossel Navegação
  test("23. O carrossel deve trocar automaticamente as imagens (lógica de índice)", () => {
    const totalSlides = 3
    let slideIndex = 0

    function nextSlide() {
      slideIndex++
      if (slideIndex >= totalSlides) slideIndex = 0
    }

    function prevSlide() {
      slideIndex--
      if (slideIndex < 0) slideIndex = totalSlides - 1
    }

    nextSlide()
    expect(slideIndex).toBe(1)

    nextSlide()
    expect(slideIndex).toBe(2)

    nextSlide() 
    expect(slideIndex).toBe(0)

    prevSlide() 
    expect(slideIndex).toBe(2)
  })

  // Teste 24 - Botões Adicionar / Remover / Finalizar
  test("24. Botões Adicionar / Remover / Finalizar devem funcionar corretamente", () => {
    const produto1 = { nome: "Ração", preco: 50 }
    const produto2 = { nome: "Brinquedo", preco: 25 }

    // Adicionar
    adicionarCarrinho(produto1)
    adicionarCarrinho(produto2)
    expect(carrinho).toHaveLength(2)

    // Remover 
    removerCarrinho()
    expect(carrinho).toHaveLength(1)
    expect(carrinho[0].nome).toBe("Brinquedo")

    // Finaliza limpa carrinho e retorna total
    const total = finalizarCompra()
    expect(total).toBe(25)
    expect(carrinho).toHaveLength(0)
  })
})