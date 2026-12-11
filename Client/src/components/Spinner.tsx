import { Loader2 } from 'lucide-react';

export default function Spinner({ fullPage = false }: { fullPage?: boolean }) {
  if (fullPage) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-saffron-500" />
      </div>
    );
  }
  return <Loader2 className="h-6 w-6 animate-spin text-saffron-500" />;
}
