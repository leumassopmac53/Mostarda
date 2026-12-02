# 🟠 Mostarda

**Um jogo de pet virtual.**

Cuide do **Mostarda**, seu companheiro laranja. Alimente, deixe descansar e mantenha ele feliz em todo momento!

---

## 🐾 Sobre o Mostarda

Mostarda é um petzinho laranja cheio de personalidade. Ele possui estados próprios — fica acordado, dormindo, comendo ou sonolento — e três atributos que mudam conforme você interage:

| Atributo | Descrição |
|----------|-----------|
| ⚡ Energia | Quanto descanso ele tem |
| 🍖 Satisfação | Se está bem alimentado |
| 😊 Felicidade | Quão feliz ele está |

---

## 📁 Estrutura do Projeto

```
mostarda/
├── src/             # Código-fonte do jogo
│   └── core/
│       └── domain/
│           └── entities/
│               └── Mostarda.ts    ← Entidade principal do pet
├── dist/            # Build gerado (output)
├── docs/            # Documentação e anotações do projeto
├── esbuild.mjs      # Configuração do bundler
├── tsconfig.json    # Configuração do TypeScript
└── package.json
```

### 📂 Responsabilidade das pastas

- **`src/`** — Todo o código-fonte do jogo. Aqui ficam as entidades, lógicas e regras de domínio.
- **`src/core/domain/entities/`** — Entidades do domínio. No momento, abriga a classe `Mostarda.ts`, que define os atributos e comportamentos do pet (energ ia, satisfação, felicidade e estados).
- **`dist/`** — Saída do build. Arquivos minificados e prontos para rodar no navegador. Gerado automaticamente pelo esbuild.
- **`docs/`** — Documentação, anotações e materiais de apoio ao desenvolvimento.

---

## 🛠️ Stack Tecnológica

| Tecnologia | Uso |
|------------|-----|
| **[TypeScript 5.9](https://www.typescriptlang.org/)** | Linguagem principal — tipagem segura e melhor DX |
| **[esbuild 0.28](https://esbuild.github.io/)** | Bundler ultra-rápido — compilando TS → JS em milissegundos |
| **HTML / CSS** | Interface do jogo rolando direto no navegador |

---

## 🚀 Scripts

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Modo desenvolvimento — watch ativo, rebuild automático ao salvar, sem minificação |
| `npm run build` | Build de produção — compacta e minifica tudo em `dist/` |
| `npm run check` | Verifica erros de tipe sem gerar output (`tsc --noEmit`) |
| `npm test` | Roda os testes |

---

*Feito com 🧡 por Samuel Campos.*
