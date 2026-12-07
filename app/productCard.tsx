import { Card } from "@heroui/react";
import Link from "next/link";
import { Labial } from "@/services/products-service";

interface Props {
    labial: Labial;
}

export function ProductCard({ labial }: Props) {
    return (
        <Card className="w-[220px] gap-2">
            <Link href={`/products/${labial.id}`}>
                <img
                    alt={labial.nombre}
                    className="aspect-square w-full rounded-2xl object-cover"
                    loading="lazy"
                    src={labial.imagen_url ?? ""}
                />
                <Card.Header>
                    <Card.Title>{labial.nombre}</Card.Title>
                    <Card.Description>💲{labial.precio} MXN</Card.Description>
                    <Card.Description>
                        🎨 {labial.tono} · {labial.acabado}
                    </Card.Description>
                </Card.Header>
            </Link>
            <Card.Footer className="flex flex-col items-start gap-2">
                <span className="text-xs">{labial.descripcion}</span>
                <button className="rounded-lg bg-pink-600 px-4 py-2 text-sm font-bold text-white">
                    comprar 💲
                </button>
                <button className="rounded-lg bg-pink-600 px-4 py-2 text-sm font-bold text-white">
                    agregar al carrito 🛒
                </button>
            </Card.Footer>
        </Card>
    );
}