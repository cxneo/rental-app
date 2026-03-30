import { Suspense, lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import { AppShell } from './app-shell';

type PlaceholderProps = {
  title: string;
  description: string;
  hints: string[];
};

function createLazyPlaceholderPage(props: PlaceholderProps) {
  return lazy(async () => {
    const module = await import('../routes/dashboard-placeholder');

    return {
      default: function PlaceholderPage() {
        return (
          <module.DashboardPlaceholder
            title={props.title}
            description={props.description}
            hints={props.hints}
          />
        );
      },
    };
  });
}

const DashboardPage = createLazyPlaceholderPage({
  title: '仪表盘',
  description: '这里会显示今日租赁概览、订单状态和待办提醒。',
  hints: ['使用左侧导航查看资产、客户和订单。'],
});

const AssetsPage = createLazyPlaceholderPage({
  title: '资产',
  description: '在这里管理可租赁资产、库存和基础信息。',
  hints: ['前往“资产”页面开始录入设备。'],
});

const CustomersPage = createLazyPlaceholderPage({
  title: '客户',
  description: '这里会展示客户档案、联系方式和租赁历史。',
  hints: ['前往“客户”页面创建第一位客户。'],
});

const OrdersPage = createLazyPlaceholderPage({
  title: '订单',
  description: '这里会展示租赁订单、归还状态和结算记录。',
  hints: ['前往“订单”页面创建新的租赁单。'],
});

const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<div className="text-sm text-slate-500">加载中...</div>}>
            <DashboardPage />
          </Suspense>
        ),
      },
      {
        path: 'assets',
        element: (
          <Suspense fallback={<div className="text-sm text-slate-500">加载中...</div>}>
            <AssetsPage />
          </Suspense>
        ),
      },
      {
        path: 'customers',
        element: (
          <Suspense fallback={<div className="text-sm text-slate-500">加载中...</div>}>
            <CustomersPage />
          </Suspense>
        ),
      },
      {
        path: 'orders',
        element: (
          <Suspense fallback={<div className="text-sm text-slate-500">加载中...</div>}>
            <OrdersPage />
          </Suspense>
        ),
      },
    ],
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
