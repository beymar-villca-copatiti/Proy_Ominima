import { useState } from "react";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "./ui/dropdown-menu";
import { MoreVertical, Edit, Trash2, Eye, Download, Plus, Copy } from "lucide-react";

interface ActionDropdownProps {
  type: "training" | "nutrition" | "exercise" | "meal" | "program";
  onEdit?: () => void;
  onDelete?: () => void;
  onView?: () => void;
  onDownload?: () => void;
  onDuplicate?: () => void;
  onAdd?: () => void;
}

export function ActionDropdown({ 
  type, 
  onEdit, 
  onDelete, 
  onView, 
  onDownload, 
  onDuplicate,
  onAdd 
}: ActionDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleAction = (action: () => void) => {
    setIsOpen(false);
    action();
  };

  const getMenuItems = () => {
    switch (type) {
      case "training":
        return (
          <>
            {onView && (
              <DropdownMenuItem onClick={() => handleAction(onView)} className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Voir les détails
              </DropdownMenuItem>
            )}
            {onEdit && (
              <DropdownMenuItem onClick={() => handleAction(onEdit)} className="flex items-center gap-2">
                <Edit className="w-4 h-4" />
                Modifier le programme
              </DropdownMenuItem>
            )}
            {onDuplicate && (
              <DropdownMenuItem onClick={() => handleAction(onDuplicate)} className="flex items-center gap-2">
                <Copy className="w-4 h-4" />
                Dupliquer
              </DropdownMenuItem>
            )}
            {onDownload && (
              <DropdownMenuItem onClick={() => handleAction(onDownload)} className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Exporter PDF
              </DropdownMenuItem>
            )}
            {onAdd && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => handleAction(onAdd)} className="flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Ajouter exercice
                </DropdownMenuItem>
              </>
            )}
            {onDelete && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => handleAction(onDelete)} 
                  className="flex items-center gap-2 text-red-600 focus:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                  Supprimer
                </DropdownMenuItem>
              </>
            )}
          </>
        );

      case "nutrition":
        return (
          <>
            {onView && (
              <DropdownMenuItem onClick={() => handleAction(onView)} className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Voir les détails
              </DropdownMenuItem>
            )}
            {onEdit && (
              <DropdownMenuItem onClick={() => handleAction(onEdit)} className="flex items-center gap-2">
                <Edit className="w-4 h-4" />
                Modifier le programme
              </DropdownMenuItem>
            )}
            {onDuplicate && (
              <DropdownMenuItem onClick={() => handleAction(onDuplicate)} className="flex items-center gap-2">
                <Copy className="w-4 h-4" />
                Dupliquer
              </DropdownMenuItem>
            )}
            {onDownload && (
              <DropdownMenuItem onClick={() => handleAction(onDownload)} className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Exporter PDF
              </DropdownMenuItem>
            )}
            {onAdd && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => handleAction(onAdd)} className="flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Ajouter repas
                </DropdownMenuItem>
              </>
            )}
            {onDelete && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => handleAction(onDelete)} 
                  className="flex items-center gap-2 text-red-600 focus:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                  Supprimer
                </DropdownMenuItem>
              </>
            )}
          </>
        );

      case "exercise":
        return (
          <>
            {onEdit && (
              <DropdownMenuItem onClick={() => handleAction(onEdit)} className="flex items-center gap-2">
                <Edit className="w-4 h-4" />
                Modifier
              </DropdownMenuItem>
            )}
            {onDuplicate && (
              <DropdownMenuItem onClick={() => handleAction(onDuplicate)} className="flex items-center gap-2">
                <Copy className="w-4 h-4" />
                Dupliquer
              </DropdownMenuItem>
            )}
            {onDelete && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => handleAction(onDelete)} 
                  className="flex items-center gap-2 text-red-600 focus:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                  Supprimer
                </DropdownMenuItem>
              </>
            )}
          </>
        );

      case "meal":
        return (
          <>
            {onEdit && (
              <DropdownMenuItem onClick={() => handleAction(onEdit)} className="flex items-center gap-2">
                <Edit className="w-4 h-4" />
                Modifier
              </DropdownMenuItem>
            )}
            {onDuplicate && (
              <DropdownMenuItem onClick={() => handleAction(onDuplicate)} className="flex items-center gap-2">
                <Copy className="w-4 h-4" />
                Dupliquer
              </DropdownMenuItem>
            )}
            {onDelete && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => handleAction(onDelete)} 
                  className="flex items-center gap-2 text-red-600 focus:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                  Supprimer
                </DropdownMenuItem>
              </>
            )}
          </>
        );

      default:
        return (
          <>
            {onEdit && (
              <DropdownMenuItem onClick={() => handleAction(onEdit)} className="flex items-center gap-2">
                <Edit className="w-4 h-4" />
                Modifier
              </DropdownMenuItem>
            )}
            {onDelete && (
              <DropdownMenuItem 
                onClick={() => handleAction(onDelete)} 
                className="flex items-center gap-2 text-red-600 focus:text-red-600"
              >
                <Trash2 className="w-4 h-4" />
                Supprimer
              </DropdownMenuItem>
            )}
          </>
        );
    }
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 hover:bg-gray-100"
        >
          <MoreVertical className="h-4 w-4" />
          <span className="sr-only">Ouvrir le menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[200px]">
        {getMenuItems()}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}