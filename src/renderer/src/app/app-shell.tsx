import { Link, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const navItems = [
  { to: '/', labelKey: 'navigation.nav.dashboard' },
  { to: '/assets', labelKey: 'navigation.nav.assets' },
  { to: '/customers', labelKey: 'navigation.nav.customers' },
  { to: '/orders', labelKey: 'entities.entity.order' },
];

export function AppShell() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <aside className="flex w-64 flex-col border-r border-slate-200 bg-white px-4 py-6 shadow-sm">
        <div className="mb-8">
          <p className="text-lg font-semibold text-slate-950">{t('common.app.title')}</p>
          <p className="mt-1 text-sm text-slate-500">{t('common.app.loading')}</p>
        </div>

        <nav aria-label={t('common.app.title')} className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950"
            >
              {t(item.labelKey)}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
