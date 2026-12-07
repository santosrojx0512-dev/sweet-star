import Link from "next/link";
import { getLabiales } from "@/services/products-service";

export default async function LabialesAdmin() {
    // leer todos los labiales desde Supabase
    const labiales = await getLabiales();

    return (
        <main className="p-8">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-3xl font-bold">Labiales</h1>
                <Link
                    href="/dashboard/products/new"
                    className="rounded-lg bg-pink-600 px-4 py-2 font-bold text-white"
                >
                    Agregar labial
                </Link>
            </div>

            <div className="overflow-x-auto rounded-2xl bg-zinc-900 p-4">
                <table className="w-full text-left">
                    <thead className="text-sm text-gray-400">
                        <tr>
                            <th className="p-3">Nombre</th>
                            <th className="p-3">Descripción</th>
                            <th className="p-3">Tono</th>
                            <th className="p-3">Acabado</th>
                            <th className="p-3">Precio</th>
                            <th className="p-3">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {labiales.map((labial) => (
                            <tr key={labial.id} className="border-t border-zinc-700">
                                <td className="p-3">{labial.nombre}</td>
                                <td className="p-3">{labial.descripcion}</td>
                                <td className="p-3">{labial.tono}</td>
                                <td className="p-3">{labial.acabado}</td>
                                <td className="p-3">{labial.precio}</td>
                                <td className="p-3">
                                    <Link
                                        href={`/dashboard/products/${labial.id}/edit`}
                                        className="font-bold text-pink-500"
                                    >
                                        Editar
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </main>
    );
}