import type { Product } from '@/context/cart-context';

type ProductoApi = {
  id: number;
  sku: string;
  nombre: string;
  descripcion: string | null;
  precioCentavos: number;
  imagenRuta: string | null;
};

export async function cargarProductos(signal: AbortSignal): Promise<Product[]> {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, '');
  if (!baseUrl) {
    throw new Error('Falta configurar la dirección del catálogo.');
  }

  const response = await fetch(`${baseUrl}/api/productos`, { signal });
  if (!response.ok) {
    throw new Error('La API no pudo devolver el catálogo.');
  }

  const productos: ProductoApi[] = await response.json();
  return productos.map((producto) => ({
    id: String(producto.id),
    sku: producto.sku,
    name: producto.nombre,
    description: producto.descripcion,
    precioCentavos: producto.precioCentavos,
    imageUrl: producto.imagenRuta ? `${baseUrl}${producto.imagenRuta}` : null,
  }));
}
