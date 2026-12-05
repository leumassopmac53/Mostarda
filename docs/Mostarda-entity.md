# 🟠 Documentação da Entity: Mostarda

## Visão Geral

**Mostarda** é a entidade central que representa o pet virtual do jogo. É uma classe imutável por fora — todas as suas mudanças de estado são controladas exclusivamente pelos métodos `eat()`, `sleep()` e `play()`. Nada escapa diretamente do objeto; ele protege suas próprias propriedades via fields privados (`#`).

O nome "Mostarda" faz referência à cor laranja característica do pet, remetendo à mostarda condimentária. A identidade visual é simples: quadrado de 64×64 pixels, cor laranja vibrante, com quatro estados possíveis que refletem seu humor e necessidades.

---

## Propriedades

### Nome: `myName`

Tipo `string`, valor fixo `'Mostarda'`. Representa a identidade do pet. Não muda ao longo da vida do jogo — é apenas um identificador para leitura.

### Dimensões: `width` / `height`

Tipos `number`, valores fixos `64`. Definidas no construtor e aceitam três tamanhos válidos: `16`, `32` ou `64`. Determinam o tamanho gráfico do sprite no renderizador. Nenhuma operação altera essas dimensões durante o runtime.

### Estado: `state`

Tipo `string`, pode assumir um dos quatro valores: `'awake'`, `'sleeping'`, `'eating'` ou `'playing'`. Representa a ação atual do Mostarda. Esse campo **nunca muda sozinho** — só é alterado quando outro sistema externo (game loop, handler de input) decide trocar o estado antes de chamar um método.

### Saciedade: `satiety`

Tipo `number`, escala de `0` a `100`. Quanto maior, mais alimentado está o pet. Quando atinge `100`, Mostarda **não pode ser alimentado novamente**. Métodos como `eat()` somam pontos aqui.

### Energia: `energy`

Tipo `number`, escala de `0` a `100`. Reflete o nível de cansaço do pet. `100` = cheio de energia, `0` = exausto.

- Para iniciar uma soneca (`sleep()`), a energia **precisa estar ≤ 40**.
- Para brincar (`play()`), a energia **precisa estar ≥ 20**.
- Se for dormir, só aceita até completar `100`.
- Se for brincar e faltar energia para cobrir o custo, o excesso de points é subtraído da saciedade (`this.#energy -= pointsOfEnergy - 100`).

### Felicidade: `happiness`

Tipo `number`, escala de `0` a `100`. Sobe com `play()` e cai naturalmente quando a saciedade ou energia ficam baixas. Quando já está em `100`, **nenhum método adicional aumenta** esse atributo.

---

## Regras de Negócio 

### Construtor

Recebe um objeto `Config` e valida **tudo** antes de permitir criação. Todas as sete propriedades (`myName`, `width`, `height`, `state`, `happiness`, `satiety`, `energy`) são obrigatórias e devem ter os tipos corretos. Propriedades extras fora desse conjunto são rejeitadas. Números precisam ser finitos (não aceita `NaN`, `Infinity`). Os valores numéricos `happiness`, `satiety` e `energy` ficam restritos ao intervalo `[0, 100]`.

Caso algo falhe, a construção lança um `DomainError`.

---

## Métodos

### `.eat(points: number): void`

Alimenta o Mostarda, somando `points` ao nível de saciedade.

**Quando permite:**
- Mostarda está acordado (`awake`).
- Saciedade ainda não atingiu o máximo (`< 100`).
- A soma `satiety + points` fica dentro do limite (`≤ 100`).

**Quando nega:**

| Condição | Motivo |
|----------|--------|
| `state === 'sleeping'` | Dormindo — não dá pra comer |
| `satiety === 100` | Já está completamente saciado |
| `satiety + points > 100` | Alimentaria além do máximo. Retorna mensagem com quantos pontos faltam |

**Resultado:** `satiety += points`. Nenhum efeito sobre `energy` ou `happiness`.

---

### `.sleep(points: number): void`

Dá descanso ao Mostarda, somando `points` ao nível de energia.

**Quando permite:**
- Mais de `40` de energia gasto (ou seja, `energy ≤ 40`).
- Mostarda não está dormindo nem comendo.
- `energy + points ≤ 100`.

**Quando nega:**

| Condição | Motivo |
|----------|--------|
| `state === 'sleeping'` | Já está dormindo |
| `state === 'eating'` | Comer tem prioridade sobre dormir |
| `energy > 40` | Ainda tem energia demais para dormir |
| `energy + points > 100` | Dormiria além do máximo |

**Resultado:** `energy += points`. Nenhuma outra propriedade é modificada.

---

### `.play(pointsOfHappy: number, pointsOfEnergy: number): void`

Brinca com o Mostarda. Aumenta felicidade e gasta energia.

**Quando permite:**
- Mostarda está acordado ou brincando (`awake` ou `playing`).
- Felicidade ainda não é `100`.
- Energia mínima de `20` para brincar.
- Resultado não viola limites individuais.

**Quando nega:**

| Condição | Motivo |
|----------|--------|
| `state === 'sleeping'` | Dormindo — não brinca |
| `state === 'eating'` | Comendo — foco total |
| `happiness === 100` | Já está completamente feliz |
| `energy < 20` | Muito cansado para qualquer atividade |

**Efeitos:**
- `energy -= pointsOfEnergy` (gasta energia).
- `happiness += pointsOfHappy` (ganha felicidade).
- Se `energy - pointsOfEnergy < 0`, o excedente vira dano à saciedade.
- Se `happiness + pointsOfHappy > 100`, o excedente de felicidade é compensado (não excede `100`).

---

## Invariantes

1. **Escritura só pelos métodos.** Nenhuma propriedade interna (`#energy`, `#satiety`, `#happiness`, `#state`) é acessível externamente. Alterações acontecem apenas via `eat()`, `sleep()` ou `play()`.

2. **Limites nunca estouram.** `satiety`, `energy` e `happiness` permanecem sempre entre `0` e `100`. Tentativas de exceder lançam `DomainError` em vez de violar o limite.

3. **Estados são mutáveis internamente mas controlados.** O construtor valida quais estados são aceitos. Durante runtime, outro sistema gerencia transições de estado.

4. **Sem ações simultâneas.** Uma ação bloqueia a outra: se Moresta está comendo, não dorme e não brinca. Se está dormindo, não come nem brinca.

5. **Construtor é rigoroso.** Sem exceções: todas as propriedades são obrigatórias, tipagem correta, valores dentro do escopo, zero chaves extras. Qualquer falha aborta a instância inteira.

---

*Documento gerado por IA e alterado e supervisionado pelo dev Samuel Campos.*
