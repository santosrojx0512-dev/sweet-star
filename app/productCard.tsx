import { Card } from "@heroui/react";
import { Labial } from "@/services/products-service";

interface Props {
    labial: Labial;
}

export function ProductCard({ labial }: Props) {
    return (
        <Card className="w-[220px] gap-2">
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
            <Card.Footer>
                <span className="text-xs">{labial.descripcion}</span>
            </Card.Footer>
        </Card>
    );
}