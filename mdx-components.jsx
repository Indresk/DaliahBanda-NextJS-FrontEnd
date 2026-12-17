// Requerido por @next/mdx en el App Router. Sin estilos globales: cada contenido MDX recibe sus
// componentes por la prop `components` (p. ej. las guías de prensa) para no afectar otras páginas.
export function useMDXComponents(components) {
	return components;
}
