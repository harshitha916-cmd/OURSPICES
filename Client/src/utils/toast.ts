export type ToastType = 'success' | 'error' | 'info';

export interface ToastPayload {
  id: number;
  message: string;
  type: ToastType;
}

const TOAST_EVENT = 'ourspices-toast';

export function toast(message: string, type: ToastType = 'success') {
  window.dispatchEvent(
    new CustomEvent<ToastPayload>(TOAST_EVENT, {
      detail: { id: Date.now() + Math.random(), message, type },
    })
  );
}

export function onToast(handler: (payload: ToastPayload) => void): () => void {
  const listener = (event: Event) => {
    handler((event as CustomEvent<ToastPayload>).detail);
  };
  window.addEventListener(TOAST_EVENT, listener);
  return () => window.removeEventListener(TOAST_EVENT, listener);
}
