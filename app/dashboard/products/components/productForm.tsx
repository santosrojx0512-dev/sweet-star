"use client"

import { Labial, saveLabial, updateLabial } from "@/services/products-service";

import { Button, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { useRouter } from "next/navigation";
import { SyntheticEvent } from "react";

interface Props {
    labial?: Labial;
}

export function ProductForm({ labial }: Props) {
    const router = useRouter();

    // si recibe un labial, estamos editando
    const editando = labial !== undefined;

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const datos = Object.fromEntries(formData);

        const nuevo = {
            nombre: String(datos.nombre),
            precio: Number(datos.precio),
            tono: String(datos.tono),
            acabado: String(datos.acabado),
            descripcion: String(datos.descripcion),
            imagen_url: String(datos.imagen_url),
        };

        // si está editando se actualiza, si no se agrega
        const request = editando
            ? updateLabial(labial.id, nuevo)
            : saveLabial(nuevo);

        request
            .then(() => {
                alert(editando ? "Labial actualizado" : "Labial guardado");
                router.push("/");
                router.refresh();
            })
            .catch((error) => {
                alert(`Error: ${error.message}`);
            });
    }

    return (
        <Form className="flex w-96 flex-col gap-4 p-8" onSubmit={handleSubmit}>
            <TextField
                isRequired
                name="nombre"
                type="text"
                defaultValue={labial?.nombre ?? ""}
                validate={(value) =>
                    value.length < 3 ? "El nombre debe tener al menos 3 letras" : null
                }
            >
                <Label>Nombre del labial</Label>
                <Input placeholder="Rosa Pastel" />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="precio"
                inputMode="decimal"
                defaultValue={labial ? String(labial.precio) : ""}
                validate={(value) =>
                    isNaN(Number(value)) || Number(value) <= 0 ? "Ingresa un precio mayor a 0" : null
                }
            >
                <Label>Precio</Label>
                <Input placeholder="150" />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="tono"
                type="text"
                defaultValue={labial?.tono ?? ""}
                validate={(value) =>
                    value.length < 3 ? "El tono debe tener al menos 3 letras" : null
                }
            >
                <Label>Tono o color</Label>
                <Input placeholder="Rosa" />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="acabado"
                type="text"
                defaultValue={labial?.acabado ?? ""}
                validate={(value) =>
                    value.length < 3 ? "El acabado debe tener al menos 3 letras" : null
                }
            >
                <Label>Acabado (mate, brillante, cremoso)</Label>
                <Input placeholder="Mate" />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="descripcion"
                type="text"
                defaultValue={labial?.descripcion ?? ""}
                validate={(value) =>
                    value.length < 8 ? "La descripción debe tener al menos 8 letras" : null
                }
            >
                <Label>Descripción</Label>
                <Input placeholder="Labial suave de larga duración" />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="imagen_url"
                type="url"
                defaultValue={labial?.imagen_url ?? ""}
                validate={(value) =>
                    !/^https?:\/\/.+/.test(value) ? "Ingresa una URL válida (http o https)" : null
                }
            >
                <Label>Imagen (URL)</Label>
                <Input placeholder="https://..." />
                <FieldError />
            </TextField>

            <div className="flex gap-2">
                <Button type="submit">
                    {editando ? "Guardar cambios" : "Agregar labial"}
                </Button>
                <Button type="reset" variant="secondary">
                    Cancelar
                </Button>
            </div>
        </Form>
    );
}