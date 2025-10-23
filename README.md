# Frontend - Expresso Consultoria Dashboard

Dashboard moderno e responsivo para visualização de dados analíticos.

## 🚀 Tecnologias

- **React 19** - Framework principal
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Chart.js** - Gráficos interativos
- **React Query** - Gerenciamento de estado e cache
- **Lucide React** - Ícones
- **Vite** - Build tool

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 🎨 Características

### Design
- **Minimalista e moderno** com interface limpa
- **Totalmente responsivo** para mobile e desktop
- **Tema consistente** com cores profissionais
- **Animações suaves** e transições

### Funcionalidades
- **4 tipos de gráficos**: Pizza, Barras, Linha e Área
- **Filtros avançados**: Data, dimensões, métricas
- **Seleção rápida de períodos**: 7, 30, 90 dias, 1 ano
- **Configurações flexíveis**: Limite, ordenação, agrupamento
- **Estado em tempo real** com indicadores de status

### Responsividade
- **Mobile-first** design
- **Sidebar colapsível** em telas pequenas
- **Filtros adaptativos** para diferentes tamanhos
- **Gráficos responsivos** que se ajustam ao container

## 🔧 Configuração

### Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto:

```env
VITE_API_URL=http://localhost:3000
```

### Proxy de Desenvolvimento
O Vite está configurado para fazer proxy das requisições `/api` para o backend em `localhost:3000`.

## 📱 Uso

### Navegação
- **Sidebar**: Selecione o tipo de gráfico desejado
- **Filtros**: Configure período, dimensões e métricas
- **Aplicar**: Clique em "Aplicar Filtros" para carregar os dados

### Tipos de Gráficos

#### Pizza e Barras
- Requerem **dimensão** (categoria, região, produto, canal)
- Ideais para comparação categórica

#### Linha e Área  
- Requerem **agrupamento temporal** (dia, semana, mês)
- Ideais para análise de tendências

### Filtros Disponíveis
- **Período**: Data inicial e final
- **Dimensão**: Categoria, região, produto, canal
- **Métrica**: Soma, média ou contagem
- **Limite**: Máximo de resultados (1-100)
- **Ordenação**: Crescente ou decrescente

## 🎯 Estrutura do Projeto

```
src/
├── components/
│   ├── Chart/           # Componentes de gráficos
│   ├── Filters/         # Componentes de filtros
│   └── Layout/          # Layout principal
├── hooks/              # Hooks customizados
├── services/           # Serviços de API
├── types/              # Definições TypeScript
└── App.tsx            # Componente principal
```

## 🚀 Deploy

### Build de Produção
```bash
npm run build
```

### Servir Localmente
```bash
npm run preview
```

### Deploy em Servidor
1. Execute `npm run build`
2. Copie a pasta `dist` para seu servidor
3. Configure o servidor para servir arquivos estáticos
4. Ajuste a `VITE_API_URL` para a URL do seu backend

## 🔗 Integração com Backend

O frontend se conecta automaticamente com o backend através da API REST:

- **GET** `/api/charts/{type}` - Dados do gráfico
- **GET** `/api/health` - Status do sistema

### Exemplo de Requisição
```typescript
GET /api/charts/pie?startDate=2024-01-01&endDate=2024-01-31&dimension=category&metric=sum(amount)
```

## 🎨 Customização

### Cores
Edite `tailwind.config.js` para personalizar o tema:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Suas cores personalizadas
      }
    }
  }
}
```

### Gráficos
Modifique `src/components/Chart/ChartComponent.tsx` para personalizar:
- Cores dos gráficos
- Opções de exibição
- Animações
- Tooltips

## 📊 Performance

- **Cache inteligente** com React Query
- **Lazy loading** de componentes
- **Otimização de re-renders**
- **Compressão de assets** no build

## 🐛 Troubleshooting

### Problemas Comuns

1. **Erro de CORS**: Verifique se o backend está rodando na porta 3000
2. **Dados não carregam**: Verifique a conexão com a API
3. **Gráficos não aparecem**: Verifique se os dados estão no formato correto

### Logs de Debug
Abra o DevTools do navegador para ver logs detalhados das requisições.