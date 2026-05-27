import { db } from '@/config/firebase';
import { addDoc, arrayRemove, arrayUnion, collection, deleteDoc, doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';

export interface PlaylistSong {
  hymnId: number;
  hymnNumber: number;
  title: string;
  firstLine: string;
  order: number;
}

export interface Playlist {
  id: string;
  name: string;
  serviceDate?: string;
  createdAt: Date;
  songs: PlaylistSong[];
}

interface UsePlaylistReturn {
  playlists: Playlist[];
  loading: boolean;
  error: string | null;
  getPlaylist: (id: string) => Playlist | undefined;
  createPlaylist: (name: string, serviceDate?: string) => Promise<string>;
  deletePlaylist: (id: string) => Promise<void>;
  addSongToPlaylist: (playlistId: string, song: PlaylistSong) => Promise<void>;
  removeSongFromPlaylist: (playlistId: string, hymnId: number) => Promise<void>;
  reorderSongs: (playlistId: string, songs: PlaylistSong[]) => Promise<void>;
  updatePlaylistName: (playlistId: string, newName: string) => Promise<void>;
}

export function usePlaylist(): UsePlaylistReturn {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const unsubscribe = onSnapshot(
      collection(db, 'playlists'),
      (snapshot) => {
        try {
          const data: Playlist[] = [];
          snapshot.forEach((doc) => {
            const docData = doc.data();
            data.push({
              id: doc.id,
              name: docData.name,
              serviceDate: docData.serviceDate,
              createdAt: docData.createdAt?.toDate?.() || new Date(),
              songs: docData.songs || [],
            } as Playlist);
          });
          // Sort by creation date (newest first)
          data.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
          setPlaylists(data);
          setLoading(false);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Unknown error');
          setLoading(false);
        }
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const createPlaylist = useCallback(async (name: string, serviceDate?: string): Promise<string> => {
    try {
      const docRef = await addDoc(collection(db, 'playlists'), {
        name,
        serviceDate,
        createdAt: new Date(),
        songs: [],
      });
      return docRef.id;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create playlist');
      throw err;
    }
  }, []);

  const deletePlaylist = useCallback(async (id: string) => {
    try {
      await deleteDoc(doc(db, 'playlists', id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete playlist');
      throw err;
    }
  }, []);

  const addSongToPlaylist = useCallback(async (playlistId: string, song: PlaylistSong) => {
    try {
      const playlistRef = doc(db, 'playlists', playlistId);
      await updateDoc(playlistRef, {
        songs: arrayUnion(song),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add song to playlist');
      throw err;
    }
  }, []);

  const removeSongFromPlaylist = useCallback(async (playlistId: string, hymnId: number) => {
    try {
      const playlistDoc = playlists.find(p => p.id === playlistId);
      if (!playlistDoc) return;

      const songToRemove = playlistDoc.songs.find(s => s.hymnId === hymnId);
      if (songToRemove) {
        const playlistRef = doc(db, 'playlists', playlistId);
        await updateDoc(playlistRef, {
          songs: arrayRemove(songToRemove),
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove song from playlist');
      throw err;
    }
  }, [playlists]);

  const reorderSongs = useCallback(async (playlistId: string, songs: PlaylistSong[]) => {
    try {
      const playlistRef = doc(db, 'playlists', playlistId);
      await updateDoc(playlistRef, {
        songs: songs.sort((a, b) => a.order - b.order),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reorder songs');
      throw err;
    }
  }, []);

  const updatePlaylistName = useCallback(async (playlistId: string, newName: string) => {
    try {
      const playlistRef = doc(db, 'playlists', playlistId);
      await updateDoc(playlistRef, {
        name: newName,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update playlist name');
      throw err;
    }
  }, []);

  const getPlaylist = useCallback((id: string): Playlist | undefined => {
    return playlists.find(p => p.id === id);
  }, [playlists]);

  return {
    playlists,
    loading,
    error,
    getPlaylist,
    createPlaylist,
    deletePlaylist,
    addSongToPlaylist,
    removeSongFromPlaylist,
    reorderSongs,
    updatePlaylistName,
  };
}
