# Ilegra - Frontend Challenge (Filtro e Seleção)

Este projeto foi desenvolvido como parte de um processo seletivo para a [Ilegra](https://www.ilegra.com/pt), focado em demonstrar habilidades de desenvolvimento frontend utilizando React, Material UI e boas práticas de arquitetura e estilização.

## 🚀 Sobre o Projeto

O objetivo principal da aplicação é fornecer uma interface de dashboard onde o usuário pode visualizar uma lista de produtos e filtrá-los dinamicamente por categoria. A aplicação simula uma integração com API através de um mock assíncrono.

### 🛠 Tecnologias Utilizadas

- **React 19**: Biblioteca principal para construção da interface.
- **Vite**: Ferramenta de build de próxima geração para um desenvolvimento rápido.
- **Material UI (MUI) v7**: Framework de componentes para um design moderno e responsivo.
- **TypeScript (Mock)**: Utilizado para garantir tipagem nos dados simulados.
- **CSS3**: Estilização externa para melhor organização e performance.
- **Yarn**: Gerenciador de pacotes.

## ✨ Funcionalidades

- **Carregamento Assíncrono**: Simulação de busca de dados em API com feedback visual de carregamento (Spinner).
- **Filtro Dinâmico**: O sistema extrai automaticamente as categorias existentes nos dados e popula o seletor.
- **Filtro de "Todas as Categorias"**: Opção para resetar o filtro e visualizar a lista completa.
- **Layout Responsivo**: Interface adaptável para dispositivos móveis, tablets e desktops utilizando Grid System do MUI.
- **Dashboard Moderno**: Interface polida com sombras, bordas arredondadas e feedback de hover na tabela.
- **Empty State**: Tratamento visual para quando nenhum resultado é encontrado no filtro.

## 📁 Estrutura do Projeto

```text
src/
├── components/
│   ├── List/       # Componente de tabela para exibição de dados
│   └── Select/     # Componente de dropdown customizado e reutilizável
├── assets/         # Recursos estáticos (imagens/svgs)
├── App.jsx         # Componente principal e lógica de estado/filtro
├── main.jsx        # Ponto de entrada da aplicação
├── mock.ts         # Simulação de API com dados tipados
└── styless.css     # Estilização global e classes do dashboard
```

## ⚙️ Como Executar

1. **Clonar o repositório:**
   ```bash
   git clone <url-do-repositorio>
   cd Teste-Ilegra-filter-select
   ```

2. **Instalar as dependências:**
   ```bash
   yarn install
   ```

3. **Executar o projeto:**
   ```bash
   yarn start
   ```

4. **Acessar no navegador:**
   Abra [http://localhost:5173/](http://localhost:5173/) para visualizar a aplicação.

## 💡 Decisões de Implementação

- **Performance**: Utilização de `useMemo` para garantir que os filtros e a extração de categorias só ocorram quando os dados realmente mudarem.
- **Arquitetura**: Separação de componentes (`List` e `Select`) para promover reuso e facilidade de teste.
- **Estilização**: Extração de estilos para um arquivo `.css` dedicado, visando manter o código JSX limpo e facilitar a manutenção visual.
- **UX**: Inclusão de estados de loading e empty state para melhorar a experiência do usuário final.

---
Desenvolvido com ❤️ por [Seu Nome] para o desafio técnico da Ilegra.
