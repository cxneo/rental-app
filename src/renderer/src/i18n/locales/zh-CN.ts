const zhCN = {
  common: {
    app: {
      title: '租赁管理系统',
      loading: '加载中',
      error: '发生错误',
    },
  },
  navigation: {
    nav: {
      dashboard: '仪表盘',
      assets: '资产',
      customers: '客户',
    },
  },
  actions: {
    actions: {
      create: '新建',
      save: '保存',
      cancel: '取消',
    },
  },
  entities: {
    entity: {
      asset: '资产',
      customer: '客户',
      order: '订单',
    },
  },
} as const;

export default zhCN;
