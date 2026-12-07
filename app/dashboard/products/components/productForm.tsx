"use client"

import { saveLabial } from "@/services/products-service";

import { Button, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { useRouter } from "next/navigation";
import { SyntheticEvent } from "react";

export function ProductForm() {
    const router = useRouter();

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        // leemos lo que se escribió en el formulario
        const formData = new FormData(e.currentTarget);
        const datos = Object.fromEntries(formData);

        // armamos el labial con el precio como número
        const labial = {
            nombre: String(datos.nombre),
            precio: Number(datos.precio),
            tono: String(datos.tono),
            acabado: String(datos.acabado),
            descripcion: String(datos.descripcion),
            imagen_url: String(datos.imagen_url),
        };

        saveLabial(labial)
            .then(() => {
                alert("Labial guardado");
                // regresamos a la vista pública
                router.push("/");
            })
            .catch((error) => {
                alert(`Error al guardar el labial: ${error.message}`);
            });
    }

    return (
        <Form className="flex w-96 flex-col gap-4 p-8" onSubmit={handleSubmit}>
            <TextField
                isRequired
                name="nombre"
                type="text"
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
                validate={(value) =>
                    !/^https?:\/\/.+/.test(value) ? "Ingresa una URL válida (http o https)" : null
                }
            >
                <Label>Imagen (URL)</Label>
                <Input placeholder="https://..." />
                <FieldError />
            </TextField>

            <div className="flex gap-2">
                <Button type="submit">Agregar labial</Button>
                <Button type="reset" variant="secondary">
                    Cancelar
                </Button>
            </div>
        </Form>
    );
}