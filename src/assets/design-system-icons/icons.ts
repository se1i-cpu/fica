const iconModules = import.meta.glob('./*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export const designSystemIcons = Object.fromEntries(
  Object.entries(iconModules).map(([filePath, url]) => [
    filePath.replace('./', '').replace('.svg', ''),
    url,
  ]),
) as Record<string, string>

export type DesignSystemIconName = keyof typeof designSystemIcons
