import { Label, LabelColor } from '@/types/kanban';
import { cn } from '@/lib/utils';

interface CardLabelProps {
  label: Label;
  size?: 'compact' | 'full';
  onClick?: () => void;
}

const labelColorClasses: Record<LabelColor, string> = {
  green: 'bg-label-green hover:bg-label-green/80',
  yellow: 'bg-label-yellow hover:bg-label-yellow/80',
  orange: 'bg-label-orange hover:bg-label-orange/80',
  red: 'bg-label-red hover:bg-label-red/80',
  purple: 'bg-label-purple hover:bg-label-purple/80',
  blue: 'bg-label-blue hover:bg-label-blue/80',
  sky: 'bg-label-sky hover:bg-label-sky/80',
  lime: 'bg-label-lime hover:bg-label-lime/80',
  pink: 'bg-label-pink hover:bg-label-pink/80',
  black: 'bg-label-black hover:bg-label-black/80',
};

export const CardLabel = ({ label, size = 'full', onClick }: CardLabelProps) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded font-medium text-white cursor-pointer transition-all',
        labelColorClasses[label.color],
        size === 'compact' ? 'h-2 w-10' : 'px-3 py-1 text-xs'
      )}
      title={label.name}
    >
      {size === 'full' && label.name}
    </div>
  );
};
