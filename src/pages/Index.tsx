import { useState, useEffect } from 'react';
import { Board } from '@/components/Board';
import { Board as BoardType } from '@/types/kanban';
import { 
  ChevronDown, Star, Users, MoreHorizontal, Filter, Share2, Info,
  Eye, Printer, Settings, Image, Grid3x3, Zap, Plug, Tag, Sticker,
  FileText, Archive, UserPlus, ChevronsDown, Copy, Mail, X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useFilters } from '@/contexts/FiltersContext';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

interface IndexProps {
  board: BoardType;
  onUpdateBoard: (board: BoardType) => void;
}

const Index = ({ board, onUpdateBoard }: IndexProps) => {
  const [filterSidebarOpen, setFilterSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(board.starred || false);
  const { hasActiveFilters } = useFilters();

  // Sync favorite state when board changes
  useEffect(() => {
    setIsFavorite(!!board.starred);
  }, [board.id, board.starred]);

  const handleToggleFavorite = () => {
    const newFavoriteState = !isFavorite;
    setIsFavorite(newFavoriteState);
    onUpdateBoard({ ...board, starred: newFavoriteState });
  };

  const menuItems = [
    { icon: Share2, label: "Compartilhar", action: () => {} },
    { icon: Info, label: "Sobre este quadro", subtitle: "Adicione uma descrição ao seu quadro", action: () => {} },
    { icon: Eye, label: "Visibilidade: Área de trabalho", action: () => {} },
    { icon: Printer, label: "Imprimir, exportar e compartilhar", action: () => {} },
    { icon: Star, label: "Marcar com estrela", action: handleToggleFavorite },
    { divider: true },
    { icon: Settings, label: "Configurações", action: () => {} },
    { icon: Image, label: "Alterar Tela de Fundo", action: () => {} },
    { icon: Grid3x3, label: "Campos Personalizados", action: () => {} },
    { icon: Zap, label: "Automação", action: () => {} },
    { icon: Plug, label: "Power-Ups", action: () => {} },
    { icon: Tag, label: "Etiquetas", action: () => {} },
    { icon: Sticker, label: "Stickers", action: () => {} },
    { icon: FileText, label: "Criar template", action: () => {} },
    { divider: true },
    { icon: FileText, label: "Atividade", action: () => {} },
    { icon: Archive, label: "Itens arquivados", action: () => {} },
    { divider: true },
    { icon: UserPlus, label: "Seguir", action: () => {} },
    { icon: ChevronsDown, label: "Recolher todas as listas", action: () => {} },
    { icon: Copy, label: "Copiar quadro", action: () => {} },
    { icon: Mail, label: "E-mail para quadro", action: () => {} },
    { divider: true },
    { icon: X, label: "Fechar quadro", action: () => {}, destructive: true },
  ];

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-primary">Kanban Board</h1>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="font-semibold" data-testid="button-board-title">
              {board.title}
              <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8"
              onClick={handleToggleFavorite}
              data-testid="button-favorite"
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setFilterSidebarOpen(true)}
            data-testid="button-open-filters"
            className="relative"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filtro
            {hasActiveFilters && (
              <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                !
              </Badge>
            )}
          </Button>
          <Button variant="ghost" size="sm" data-testid="button-share">
            <Users className="w-4 h-4 mr-2" />
            Compartilhar
          </Button>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-menu">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[340px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-1">
                {menuItems.map((item, index) => {
                  if ('divider' in item && item.divider) {
                    return <Separator key={`divider-${index}`} className="my-2" />;
                  }
                  
                  const Icon = item.icon!;
                  return (
                    <Button
                      key={index}
                      variant="ghost"
                      className={`w-full justify-start h-auto py-3 ${
                        item.destructive ? 'text-destructive hover:text-destructive' : ''
                      }`}
                      onClick={() => {
                        item.action?.();
                        if (item.label === "Marcar com estrela") {
                          setMenuOpen(false);
                        }
                      }}
                      data-testid={`menu-item-${item.label?.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <Icon className="w-4 h-4 mr-3 shrink-0" />
                      <div className="text-left">
                        <div className="font-normal">{item.label}</div>
                        {item.subtitle && (
                          <div className="text-xs text-muted-foreground mt-0.5">
                            {item.subtitle}
                          </div>
                        )}
                      </div>
                    </Button>
                  );
                })}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Board */}
      <Board 
        board={board} 
        onUpdateBoard={onUpdateBoard}
        filterSidebarOpen={filterSidebarOpen}
        onFilterSidebarChange={setFilterSidebarOpen}
      />
    </div>
  );
};

export default Index;
