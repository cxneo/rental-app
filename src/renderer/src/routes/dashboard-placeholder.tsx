type DashboardPlaceholderProps = {
  title?: string;
  description?: string;
  hints?: string[];
};

export function DashboardPlaceholder({
  title = '仪表盘',
  description = '这是一个占位页面，后续将展示租赁系统的核心概览。',
  hints = ['使用左侧导航进入其他模块。'],
}: DashboardPlaceholderProps) {
  return (
    <section className="space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
        <p className="text-sm leading-6 text-slate-600">{description}</p>
      </header>

      <div className="rounded-xl bg-slate-50 p-4">
        <p className="text-sm font-medium text-slate-800">导航提示</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
          {hints.map((hint) => (
            <li key={hint}>{hint}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default DashboardPlaceholder;
