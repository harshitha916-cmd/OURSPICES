/**
 * Fallback image shown whenever a product photo fails to load
 * (bad URL, removed image, offline preview, etc.).
 */
export const PLACEHOLDER_IMAGE =
  'https://images.pexels.com/photos/8250271/pexels-photo-8250271.jpeg?auto=compress&cs=tinysrgb&w=940&h=940&fit=crop';

/**
 * Attach to any <img> via onError: swap in the placeholder once.
 * The delete guard stops infinite loops if the placeholder itself fails.
 */
export function handleImageError(
  event: React.SyntheticEvent<HTMLImageElement>
): void {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  img.src = PLACEHOLDER_IMAGE;
}

export function SmartImage(
  props: React.ImgHTMLAttributes<HTMLImageElement>
): JSX.Element {
  const { alt, onError, ...rest } = props;
  return (
    <img
      {...rest}
      alt={alt ?? ''}
      onError={(e) => {
        handleImageError(e);
        onError?.(e);
      }}
    />
  );
}
