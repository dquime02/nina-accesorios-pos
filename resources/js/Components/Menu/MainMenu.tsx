import MainMenuItem from '@/Components/Menu/MainMenuItem';
import { CircleGauge, Users } from 'lucide-react';

interface MainMenuProps {
  className?: string;
}

export default function MainMenu({ className }: MainMenuProps) {
  return (
    <div className={className}>
      <MainMenuItem
        text="Dashboard"
        link="dashboard"
        icon={<CircleGauge size={20} />}
      />
      <MainMenuItem
        text="Organizations"
        link="organizations"
        icon={<Users size={20} />}
      />
      <MainMenuItem
        text="Clientes"
        link="clientes"
        icon={<Users size={20} />}
      />
    </div>
  );
}
