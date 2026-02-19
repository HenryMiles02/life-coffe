import products from "../data/products";
import Card from "./ui/Card";

export default function Cardapio() {
  return (
    <section className="py-16 px-6 sm:px-12 lg:px-20 flex flex-col items-center gap-10 bg-brown-100" id="cardapio">
      
      <h1 className="text-orange font-family-title font-bold text-3xl sm:text-4xl md:text-5xl text-center">
        Nosso Cardápio
      </h1>

      <div className="w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <Card key={product.id}>
            
            <h2 className="text-lg sm:text-xl text-brown-300 font-bold">
              {product.name}
            </h2>

            <p className="text-sm sm:text-base text-gray-600">
              {product.description}
            </p>

            <p className="text-base sm:text-lg font-semibold">
              <span className="text-brown-300">R$</span> {product.price},00
            </p>

          </Card>
        ))}
      </div>

    </section>
  );
}
