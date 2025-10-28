import { useState, useEffect } from "react";
import { getClients } from "../services/userService";
import { Client } from "../types/types";

export const useClients = (page: number = 1, pageSize: number = 10) => {
  const [allClients, setAllClients] = useState<Client[]>([]);
  const [paginatedClients, setPaginatedClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState<number>(0);

  useEffect(() => {
    const fetchClients = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getClients();
        setAllClients(data);
        setTotalPages(Math.ceil(data.length / pageSize));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        setLoading(false);
      }
    };
    fetchClients();
  }, []);

  useEffect(() => {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginated = allClients.slice(start, end);
    setPaginatedClients(paginated);
  }, [allClients, page, pageSize]);

  return { paginatedClients, totalPages, loading, error };
};
