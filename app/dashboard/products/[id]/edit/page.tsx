import { notFound } from "next/navigation";
import { getLabialById } from "@/services/products-service";
import { ProductForm } from "@/app/dashboard/products/components/productForm";

export default async function EditarLabial({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    // el id viene de la URL: /dashboard/products/5/edit -> id = "5"
    const { id } = await params;

    // buscamos el labial con ese id
    const labial = await getLabialById(Number(id)).catch(() => null);

    // si no existe, mostramos la página 404
    if (!labial) {
        notFound();
    }

    return (
        <main>
            <h2 className="text-3xl font-bold p-8 text-pink-600">Editar labial ✏️</h2>
            <ProductForm labial={labial} />
        </main>
    );
}