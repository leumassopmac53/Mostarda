# Documentação da Entity: Food

## Visão Geral

**Food** é a entidade central que representa a comida do jogo.

Essa entity é crucial para o funcionamento do jogo. Ela é responsavel por alimentar o pet do jogo.

---

## Propriedades

### Id

Tipo `string`, valor fixo variável. É o indentificador único do comida.

### nameFood: `nome da comida`

Tipos `string`, valores variável. Define o nome da comidaa.

### category: `categoria da comida'

Tipo `string`, responsavel por categorizar e agrupar comidas.

### price: `preço da comida`

Tipo `number`, responsavel por precificar a comida.

### points: `pontos da comida`

Tipo `number`, escala de `0` a `100`. Quanto maior, mais alimentado está o pet. Quando atinge `100`, Mostarda **não pode ser alimentado novamente**. Métodos como `eat()` somam pontos aqui.


## Regras de Negócio

### Construtor

Recebe um objeto `config` e valida **tudo** antes de permitir criação. Todas as cinco propriedades (`id`, `nameFood`, `points`, `price`, `category`) são obrigatórias e devem ter os tipos corretos. Propriedades extras fora desse conjunto são rejeitadas. Números precisam ser finitos (não aceita `NaN`, `Infinity`). 

Caso algo falhe, a construção lança um `DomainError`.

---


## Invariantes

1. **Escritura só pelos métodos.** Nenhuma propriedade interna (`#id`, `#nameFood`, `#points`, `#price`, `#category`) é acessível externamente. 

2. **Limites nunca estouram.**

- `id`: máximo 50.
- `nameFood`: máximo 30.
- `category`: máximo 20.

6. **Construtor é rigoroso.** Sem exceções: todas as propriedades são obrigatórias, tipagem correta, valores dentro do escopo, zero chaves extras. Qualquer falha aborta a instância inteira.

---

*Documento gerado por IA e alterado e supervisionado pelo dev Samuel Campos.*
