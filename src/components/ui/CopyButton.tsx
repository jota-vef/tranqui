import { useState } from 'react';
import { copyToClipboard } from '../../lib/clipboard';
import { Button } from './Button';

interface CopyButtonProps {
  text: string;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'ghost' | 'link';
  onCopied?: () => void;
}

export function CopyButton({
  text,
  label = 'Copiar',
  size = 'md',
  variant = 'primary',
  onCopied,
}: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(text);
    if (success) {
      setIsCopied(true);
      onCopied?.();
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <Button
      onClick={handleCopy}
      variant={isCopied ? 'secondary' : variant}
      size={size}
      type="button"
    >
      {isCopied ? '✓ Copiado!' : label}
    </Button>
  );
}
