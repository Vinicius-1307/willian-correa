export interface CaseTranslation {
  tag: string
  title: string
  subtitle: string
  impact: string
  context: string
  problem: string[]
  keyDecision: string
  actions: string[]
  results: string[]
}

export interface CaseData extends CaseTranslation {
  slug: string
  en: CaseTranslation
}

export const casesData: CaseData[] = [
  {
    slug: 'yms',
    tag: 'YMS / Logística',
    title: 'De 3 anos para 5 meses: escalando um YMS',
    subtitle: 'Redução de 86% no tempo de implantação',
    impact: '12 unidades em 5 meses',
    context: 'Sistema altamente customizado, com baixa escalabilidade e alto custo de implantação.',
    problem: [
      'Alto tempo de implantação',
      'Dependência de desenvolvimento',
      'Baixa padronização',
      'Alto custo operacional',
    ],
    keyDecision: 'Optar por configurabilidade ao invés de customização.',
    actions: [
      'Discovery com múltiplas unidades',
      'Mapeamento de variações operacionais',
      'Criação de modelo configurável',
      'Alinhamento com engenharia',
    ],
    results: [
      'Implantação média de 15 dias por unidade',
      'Redução de 86% no tempo total',
      'Menor dependência de desenvolvimento',
      'Maior padronização',
      'Redução indireta de custos',
    ],
    en: {
      tag: 'YMS / Logistics',
      title: 'From 3 years to 5 months: scaling a YMS',
      subtitle: '86% reduction in implementation time',
      impact: '12 units in 5 months',
      context: 'Highly customized system with low scalability and high implementation cost.',
      problem: [
        'Long implementation time',
        'Development dependency',
        'Low standardization',
        'High operational cost',
      ],
      keyDecision: 'Choose configurability over customization.',
      actions: [
        'Discovery with multiple units',
        'Mapping operational variations',
        'Creating a configurable model',
        'Alignment with engineering',
      ],
      results: [
        'Average 15-day deployment per unit',
        '86% reduction in total time',
        'Less development dependency',
        'Greater standardization',
        'Indirect cost reduction',
      ],
    },
  },
  {
    slug: 'estoque',
    tag: 'ERP / Estoque',
    title: 'Transformando estoque em decisão financeira',
    subtitle: 'Redução de perdas e melhor previsibilidade',
    impact: '-8% perdas | +5% receita',
    context: 'Baixa previsibilidade e dinheiro parado em estoque.',
    problem: [
      'Operações tomavam decisões de compra com base em intuição, sem dados confiáveis.',
    ],
    keyDecision: 'Priorizar métricas de giro e consumo antes de funcionalidades avançadas.',
    actions: [
      'Giro de estoque',
      'Consumo médio',
      'Alertas inteligentes',
      'Trade-off: profundidade vs performance',
    ],
    results: [
      'Redução de perdas',
      'Melhor planejamento financeiro',
      'Expansão em clientes ativos',
    ],
    en: {
      tag: 'ERP / Inventory',
      title: 'Turning inventory into financial decision-making',
      subtitle: 'Loss reduction and better predictability',
      impact: '-8% losses | +5% revenue',
      context: 'Low predictability and cash tied up in inventory.',
      problem: [
        'Operations made purchasing decisions based on intuition, without reliable data.',
      ],
      keyDecision: 'Prioritize turnover and consumption metrics before advanced features.',
      actions: [
        'Inventory turnover',
        'Average consumption',
        'Smart alerts',
        'Trade-off: depth vs performance',
      ],
      results: [
        'Loss reduction',
        'Better financial planning',
        'Expansion in active customers',
      ],
    },
  },
  {
    slug: 'faturamento',
    tag: 'Faturamento',
    title: 'De dias para horas: automação de faturamento',
    subtitle: 'Eficiência operacional com impacto direto',
    impact: 'De 15 dias para horas',
    context: 'Processo manual, lento e caro.',
    problem: [
      'Equipe financeira gastava dias compilando dados para faturamento.',
    ],
    keyDecision: 'Começar com MVP de recorrência simples e evoluir com dados reais de uso.',
    actions: [
      'MVP de recorrência',
      'Evolução para automação total',
      'Uso de dados para evolução',
    ],
    results: [
      'Redução drástica de tempo',
      '+5% receita base',
      '+8% novos clientes',
    ],
    en: {
      tag: 'Billing',
      title: 'From days to hours: billing automation',
      subtitle: 'Operational efficiency with direct impact',
      impact: 'From 15 days to hours',
      context: 'Manual, slow, and expensive process.',
      problem: [
        'The finance team spent days compiling data for billing.',
      ],
      keyDecision: 'Start with a simple recurrence MVP and evolve with real usage data.',
      actions: [
        'Recurrence MVP',
        'Evolution to full automation',
        'Data-driven evolution',
      ],
      results: [
        'Drastic time reduction',
        '+5% base revenue',
        '+8% new customers',
      ],
    },
  },
  {
    slug: 'self-service',
    tag: 'B2B / Vendas',
    title: '+40% em vendas com self-service B2B',
    subtitle: 'Redução de lead time e aumento de receita',
    impact: '+40% vendas | -25% custo',
    context: 'Pedidos manuais e lentos.',
    problem: [
      'Clientes dependiam de ligações e e-mails para fazer pedidos.',
    ],
    keyDecision: 'Construir portal self-service validado com MVP antes de integração completa.',
    actions: [
      'Portal de pedidos',
      'Autoatendimento',
      'MVP com clientes',
    ],
    results: [
      'Lead time: 5 → 2 dias',
      '90% adesão',
      '+18% receita ERP',
    ],
    en: {
      tag: 'B2B / Sales',
      title: '+40% in sales with B2B self-service',
      subtitle: 'Lead time reduction and revenue increase',
      impact: '+40% sales | -25% cost',
      context: 'Manual and slow orders.',
      problem: [
        'Customers relied on phone calls and emails to place orders.',
      ],
      keyDecision: 'Build a self-service portal validated with an MVP before full integration.',
      actions: [
        'Order portal',
        'Self-service',
        'MVP with customers',
      ],
      results: [
        'Lead time: 5 → 2 days',
        '90% adoption',
        '+18% ERP revenue',
      ],
    },
  },
]
