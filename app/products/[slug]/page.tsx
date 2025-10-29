import { ProductDetailContent } from "@/components/ProductDetailContent";
import { getFragranceBySlug } from "@/lib/fragrance";
import { notFound } from "next/navigation";

interface ProductPageProps {
  params: { slug: string };
}

export default function ProductPage({ params }: ProductPageProps) {
  const fragrance = getFragranceBySlug(params.slug);

  if (!fragrance) {
    notFound();
  }

  return <ProductDetailContent fragrance={fragrance} />;
}
