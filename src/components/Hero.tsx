import Hero_coffe from "../assets/Gemini_Generated_Image_gw3yb0gw3yb0gw3y.png";

export default function Hero() {
  return (
    <main
      id="hero"
      className="min-h-screen flex flex-col lg:flex-row items-center justify-center gap-12 px-6 sm:px-12 lg:px-20 pt-24"
    >
      {/* Texto */}
      <div className="flex flex-col gap-8 text-center lg:text-left max-w-xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-family-title font-semibold text-orange">
          Life Coffee
        </h1>

        <div className="flex flex-col gap-3">
          <p className="text-base sm:text-lg md:text-xl font-family-text font-medium text-brown-300">
            Mais do que café, uma pausa para a vida.
          </p>
          <p className="text-base sm:text-lg md:text-xl font-family-text font-medium text-brown-300">
            A gente transforma sua pausa pro café na melhor parte do seu dia
          </p>
        </div>

        <button className="w-full sm:w-64 mx-auto lg:mx-0 text-white text-lg sm:text-xl bg-orange px-5 py-3 rounded-4xl hover:bg-orange/90 transition-all duration-300">
          Veja nosso cardápio
        </button>
      </div>

      {/* Imagem */}
      <div className="w-full max-w-md lg:max-w-lg">
        <img
          src={Hero_coffe}
          alt="Café"
          className="w-full h-72 sm:h-80 md:h-96 object-cover rounded-xl"
        />
      </div>
    </main>
  );
}
