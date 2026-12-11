import type { LucideIcon } from 'lucide-react';

interface Props {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}

export default function EmptyState({ icon: Icon, title, subtitle, action }: Props) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-cocoa-100 bg-white/60 px-6 py-16 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-turmeric-100 text-saffron-600">
        <Icon className="h-8 w-8" />
      </span>
      <h3 className="mt-5 font-display text-xl font-bold text-cocoa-900">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-cocoa-500">{subtitle}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
