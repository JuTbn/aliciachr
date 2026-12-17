import TextureTitle from "@/components/TextureTitle";
import CartView from "@/components/CartView";

export default function CartPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 font-serif">
      <TextureTitle
        as="h1"
        className="text-5xl font-normal leading-tight md:text-7xl"
      >
        Mon panier
      </TextureTitle>
      <CartView />
    </main>
  );
}