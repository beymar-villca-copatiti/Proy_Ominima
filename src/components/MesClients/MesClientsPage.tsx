import { useState } from "react";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../ui/pagination";
import { Eye } from "lucide-react";
import { useClients } from "../../hooks/useClients";
import { Client } from "../../types/types";
import Loading from "../Loading/Loading";

interface ClientTableProps {
  onClientSelect?: (client: Client) => void;
}

export function MesClientsPage({ onClientSelect }: ClientTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const { paginatedClients, totalPages, loading, error } = useClients(
    currentPage,
    10
  );

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  if (loading)
    return (
      <>
        <Loading />
      </>
    );
  if (error) return <p>Error loading clients: {error}</p>;

  return (
    <div className="flex-1 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-semibold text-gray-900">
                  Mes Clients
                </h1>
              </div>
              <p className="text-gray-600">
                Gérez vos clients et leur progression
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Client Table */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 hover:bg-gray-50">
                <TableHead className="text-left font-semibold text-gray-700">
                  Client
                </TableHead>
                <TableHead className="text-left font-semibold text-gray-700">
                  Prochain call
                </TableHead>
                <TableHead className="text-center font-semibold text-gray-700 w-24">
                  Details
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedClients.map((client) => (
                <TableRow
                  key={client.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={client.profile_picture} />
                        <AvatarFallback className="bg-blue-100 text-blue-600 font-medium">
                          {getInitials(client.full_name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-gray-900">
                          {client.full_name}
                          <div className="text-xs text-gray-700">
                            {client.email}
                          </div>
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-700">Ninguna llamada</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onClientSelect?.(client)}
                        className="p-2 hover:bg-blue-50 text-blue-600"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between">
            <Pagination className="justify-end">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    size="sm"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    className={
                      currentPage === 1
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>

                {[...Array(totalPages).keys()].map((page) => (
                  <PaginationItem key={page + 1}>
                    <PaginationLink
                      size="sm"
                      onClick={() => setCurrentPage(page + 1)}
                      isActive={currentPage === page + 1}
                      className="cursor-pointer"
                    >
                      {page + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext
                    size="sm"
                    onClick={() =>
                      setCurrentPage(Math.min(totalPages, currentPage + 1))
                    }
                    className={
                      currentPage === totalPages
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>
    </div>
  );
}
