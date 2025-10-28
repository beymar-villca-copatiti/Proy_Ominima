import { useEffect, useState } from "react";
import { progress_photos } from "../types/types";
import { getMedias } from "../services/mediasService";

export const useMedia = (userId: string) => {
  const [media, setMedia] = useState<progress_photos[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const data = await getMedias(userId);
        setMedia(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchMedia();
    } else {
      setLoading(false);
    }
  }, [userId]);

  return { media };
};
