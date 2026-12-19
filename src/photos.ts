// The optional standalone HTML carries its own photo collection. On the web,
// keep the same relative paths for Vite, repository subpaths and local servers.
const embedded = document.getElementById('yujian-photos')?.textContent;
const collection: Record<string, string> | undefined = embedded ? JSON.parse(embedded) : undefined;
const image = (name: string) => collection?.[name] ?? './assets/yj/' + name;
export const refImage = (index: number) => image('ref-' + index + '.webp');
export const travelPhoto = (index: number) => image('pic-' + index + '.webp');
