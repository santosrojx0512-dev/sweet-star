import Link from "next/link";
import { notFound } from "next/navigation";
import { getLabialById } from "@/services/products-service";

export default async function DetalleLabial({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const labial = await getLabialById(Number(id)).catch(() => null);

    if (!labial) {
        notFound();
    }

    return (
        <main className="p-8">
            <Link
                href="/"
                className="rounded-lg bg-pink-600 px-4 py-2 font-bold text-white"
            >
                Volver
            </Link>

            <div className="mt-6 flex flex-col gap-8 rounded-2xl bg-zinc-900 p-8 md:flex-row">
                <img
                    alt={labial.nombre}
                    className="w-full rounded-2xl object-cover md:w-1/2"
                    src={labial.imagen_url ?? ""}
                />
                <div className="flex flex-col gap-3">
                    <h1 className="text-4xl font-bold">{labial.nombre}</h1>
                    <p className="text-2xl font-bold text-green-500">
                        ${labial.precio} MXN
                    </p>
                    <p>🎨 Tono: {labial.tono}</p>
                    <p>✨ Acabado: {labial.acabado}</p>
                    <p className="text-gray-300">{labial.descripcion}</p>
                </div>
            </div>
        </main>
    );
}