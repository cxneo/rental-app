import { render as rtlRender, RenderOptions, RenderResult } from '@testing-library/react';
import { ReactElement, ReactNode } from 'react';
import { MemoryRouter, MemoryRouterProps, Routes, Route } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from '../../src/renderer/src/i18n';

// 扩展的渲染选项
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  routerProps?: MemoryRouterProps;
  withI18n?: boolean;
}

// 创建测试用的 i18n 实例（简化版）
const createTestI18n = () => {
  return i18n;
};

// 渲染包装器组件
function createWrapper(
  options: CustomRenderOptions = {}
): React.FC<{ children: ReactNode }> {
  const { routerProps = { initialEntries: ['/'] }, withI18n = true } = options;

  return function Wrapper({ children }: { children: ReactNode }): ReactElement {
    const content = (
      <MemoryRouter {...routerProps}>
        {children}
      </MemoryRouter>
    );

    if (withI18n) {
      return (
        <I18nextProvider i18n={createTestI18n()}>
          {content}
        </I18nextProvider>
      );
    }

    return content;
  };
}

// 自定义 render 函数
export function renderWithRouter(
  ui: ReactElement,
  options: CustomRenderOptions = {}
): RenderResult {
  const Wrapper = createWrapper(options);
  
  return rtlRender(ui, {
    ...options,
    wrapper: Wrapper
  });
}

// 带路由的渲染（用于测试路由行为）
export function renderWithRoutes(
  routes: Array<{ path: string; element: ReactElement }>,
  options: CustomRenderOptions & { initialEntry?: string } = {}
): RenderResult {
  const { initialEntry = '/', ...renderOptions } = options;
  
  const Wrapper = createWrapper({
    ...renderOptions,
    routerProps: { initialEntries: [initialEntry] }
  });

  const App = () => (
    <Routes>
      {routes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
    </Routes>
  );

  return rtlRender(<App />, {
    ...renderOptions,
    wrapper: Wrapper
  });
}

// 导出基础 RTL 工具
export { screen, fireEvent, waitFor, within } from '@testing-library/react';
export { userEvent } from '@testing-library/user-event';
export * from '@testing-library/react';
