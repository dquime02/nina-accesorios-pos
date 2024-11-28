
export function fileSize(size: number) {
  const i = Math.floor(Math.log(size) / Math.log(1024));
  return (
    Number((size / Math.pow(1024, i)).toFixed(2)) +
    ' ' +
    ['B', 'kB', 'MB', 'GB', 'TB'][i]
  );
}

export const isActiveMenu = (link: string): boolean => route().current(link + '*');
export const isActiveLink = (link: string): boolean => route().current(link);

export const urlImagen = (url: string = ''): string => `/storage/${url}`
