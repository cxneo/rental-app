import { describe, expect, it } from 'vitest';

import { renderWithRouter, screen } from '../support/render-with-router';
import { AppShell } from '../../src/renderer/src/app/app-shell';

describe('AppShell', () => {
  it('renders the shell', () => {
    renderWithRouter(<AppShell />);

    expect(screen.getByText('租赁管理系统')).toBeTruthy();
  });

  it('renders navigation links with correct targets', () => {
    renderWithRouter(<AppShell />);

    expect(screen.getByRole('link', { name: '仪表盘' }).getAttribute('href')).toBe('/');
    expect(screen.getByRole('link', { name: '资产' }).getAttribute('href')).toBe('/assets');
    expect(screen.getByRole('link', { name: '客户' }).getAttribute('href')).toBe('/customers');
    expect(screen.getByRole('link', { name: '订单' }).getAttribute('href')).toBe('/orders');
  });

  it('shows the default language text', () => {
    renderWithRouter(<AppShell />);

    expect(screen.getByText('加载中')).toBeTruthy();
  });
});
