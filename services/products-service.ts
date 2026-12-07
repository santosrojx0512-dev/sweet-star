// services/products-service.ts
// Funciones para hablar con la tabla "labiales" de Supabase

import { supabase } from "@/lib/supabase";



export type Labial = {
    id: number;
    nombre: string;
    precio: number;
    tono: string;
    acabado: string;
    descripcion: string | null;
    imagen_url: string | null;
    created_at?: string;
};

// Traer todos los labiales
export async function getLabiales(): Promise<Labial[]> {
    const { data, error } = await supabase
        .from("labiales")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        throw new Error(`Error al obtener labiales: ${error.message}`);
    }

    return data as Labial[];
}



// Traer un labial por su id
export async function getLabialById(id: number): Promise<Labial> {
    const { data, error } = await supabase
        .from("labiales")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        throw new Error(`Error al obtener el labial: ${error.message}`);
    }

    return data as Labial;
}

// Guardar un labial nuevo (sin id)
export async function saveLabial(labial: Omit<Labial, "id" | "created_at">): Promise<Labial> {
    const { data, error } = await supabase
        .from("labiales")
        .insert(labial)
        .select()
        .single();

    if (error) {
        throw new Error(`Error al guardar el labial: ${error.message}`);
    }

    return data as Labial;
}

// Actualizar un labial que ya existe
export async function updateLabial(
    id: number,
    labial: Omit<Labial, "id" | "created_at">
): Promise<Labial> {
    const { data, error } = await supabase
        .from("labiales")
        .update(labial)
        .eq("id", id)
        .select()
        .single();

    if (error) {
        throw new Error(`Error al actualizar el labial: ${error.message}`);
    }

    return data as Labial;
}