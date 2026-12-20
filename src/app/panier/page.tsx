import TextureTitle from "@/components/TextureTitle";
import CartView from "@/components/CartView";

export default function CartPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10 font-serif md:py-16">
      <TextureTitle
        as="h1"
        className="text-4xl font-normal leading-tight md:text-7xl"
      >
        Mon panier
      </TextureTitle>
      <CartView />
    </main>
  );
}