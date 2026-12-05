
# 🟠 Mostarda

**Um jogo de pet virtual.**

Cuide do **Mostarda**, seu companheiro laranja. Alimente, deixe descansar e mantenha ele feliz!

---

## 🐾 Sobre o projeto

Mostarda é um jogo de pet virtual inspirado nos clássicos jogos de cuidar de animais de estimação.

O jogador deverá cuidar de Mostarda, um pet com personalidade e necessidades próprias. Suas interações influenciam diretamente seus atributos e estados.

### Atributos

| Atributo | Descrição |
|---|---|
| ⚡ Energia | Representa a disposição do Mostarda. |
| 🍖 Satisfação | Representa suas necessidades alimentares. |
| 😊 Felicidade | Representa seu bem-estar. |

### Estados

| Estado | Descrição |
|---|---|
| Acordado | Mostarda está ativo. |
| Dormindo | Mostarda está descansando. |
| Comendo | Mostarda está se alimentando. |
| Sonolento | Mostarda está com sono. |

---

## 🚧 Status do desenvolvimento

O projeto está em desenvolvimento e atualmente concentra seus esforços na implementação das regras de negócio e na modelagem do domínio.

A interface e a experiência visual do jogo ainda não foram implementadas.

---

## 📁 Estrutura do projeto

```text
mostarda/
├── src/
│   └── core/
│       └── domain/
│           └── entities/
│               └── Mostarda.ts
├── public/
├── docs/
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

### Responsabilidade das pastas

| Diretório / Arquivo | Responsabilidade |
|---|---|
| `src/` | Código-fonte da aplicação. |
| `src/core/domain/` | Regras de negócio e conceitos centrais do jogo. |
| `src/core/domain/entities/` | Entidades que representam os elementos do domínio. |
| `public/` | Arquivos estáticos públicos. |
| `docs/` | Documentação e anotações do desenvolvimento. |

---

## 🛠️ Stack tecnológica

| Tecnologia | Utilização |
|---|---|
| [TypeScript](https://www.typescriptlang.org/) | Linguagem principal do projeto. |
| [Vite](https://vite.dev/) | Ferramenta de desenvolvimento e build. |
| [Phaser](https://phaser.io/) | Framework para desenvolvimento do jogo. |
| HTML / CSS | Estrutura e estilização da interface. |

---

## 🚀 Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera a versão de produção. |
| `npm run check` | Verifica erros de tipagem. |
| `npm test` | Executa os testes. |

---

## 🤝 Colaboração

Contribuições e sugestões são bem-vindas!

Se você tem interesse em desenvolvimento de jogos, TypeScript ou Phaser, fique à vontade para participar do projeto.

---

*Feito com 🧡 por Samuel Campos.*
