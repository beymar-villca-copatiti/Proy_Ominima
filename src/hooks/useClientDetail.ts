import { useState, useEffect } from "react";
import { getClientById } from "../services/clientDetailService";
import { Client } from "../types/types";

export const useClientDetail = (clientId: string) => {
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClientDetail = async () => {
      if (!clientId) return;

      setLoading(true);
      setError(null);
      try {
        const data = await getClientById(clientId);
        if (data) {
          setClient(data);
        } else {
          setError("Client not found");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        setLoading(false);
      }
    };

    fetchClientDetail();
  }, [clientId]);

  return { client, loading, error };
};
