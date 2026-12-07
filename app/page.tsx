import { getLabiales } from "@/services/products-service";
import { ProductCard } from "./productCard";

export default async function Home() {
  // leer la lista de labiales desde Supabase
  const labiales = await getLabiales();

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <h1 className="text-3xl font-bold text-pink-600">⭐ Sweet Star 💖 </h1>
      <p className="text-gray-500">Labiales para brillar todos los días</p>

      <div className="flex flex-wrap gap-4 justify-center">
        {labiales.map((labial) => (
          <ProductCard key={labial.id} labial={labial} />
        ))}
      </div>
    </div>
  );
}