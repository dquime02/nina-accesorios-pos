import MainMenuItem from '@/Components/Menu/MainMenuItem';
import { AlignEndHorizontal, Bus, CircleGauge, FilePlus, Gem, Layers2, ShoppingCart, Users } from 'lucide-react';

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
        text="Punto de venta"
        link="clientes"
        icon={<ShoppingCart size={20} />}
      />
      <MainMenuItem
        text="Ventas"
        link="clientes"
        icon={<FilePlus size={20} />}
      />
      <MainMenuItem
        text="Productos"
        link="clientes"
        icon={<Gem size={20} />}
      />
      <MainMenuItem
        text="Clientes"
        link="clientes"
        icon={<Users size={20} />}
      />
      <MainMenuItem
        text="Proveedores"
        link="clientes"
        icon={<Bus size={20} />}
      />
      <MainMenuItem
        text="Categorías"
        link="clientes"
        icon={<Layers2 size={20} />}
      />
      <MainMenuItem
        text="Finanzas"
        link="clientes"
        icon={<AlignEndHorizontal size={20} />}
      />
    </div>
  );
}
