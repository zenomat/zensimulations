// Shared screenshot registry. Each project registers its screenshots; the viewer and figures look them up by id.
const base = import.meta.env.BASE_URL;

export interface Shot {
  id: string;
  folder: string; // public/images/<folder>/
  category: string;
  title: string;
  caption: string;
  alt: string;
  theme: 'light' | 'dark';
}

const all: Shot[] = [];
export const register = (list: Shot[]) => { all.push(...list); return list; };
export const shot = (id: string) => {
  const s = all.find((x) => x.id === id);
  if (!s) throw new Error('Unknown screenshot ' + id);
  return s;
};
export const shotsOf = (folder: string) => all.filter((s) => s.folder === folder);
export const img = (id: string) => `${base}images/${shot(id).folder}/${id}.webp`;
export const thumb = (id: string) => `${base}images/${shot(id).folder}/thumbnails/${id}.webp`;
