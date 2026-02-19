import AboutImg from "../assets/sobre.jpg";

export default function About() {
  return (
    <section
      id="sobre"
      className="px-6 sm:px-12 lg:px-20 py-16 bg-brown-100"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 bg-white p-6 sm:p-10 rounded-2xl shadow-md">
        
        {/* Imagem */}
        <div className="w-full lg:w-1/2">
          <img
            src={AboutImg}
            alt="Sobre a Life Coffee"
            className="w-full h-72 sm:h-80 md:h-96 object-cover rounded-xl"
          />
        </div>

        {/* Texto */}
        <div className="flex flex-col gap-5 text-base sm:text-lg text-gray-700 lg:w-1/2">
          <h1 className="font-family-title text-2xl sm:text-3xl md:text-4xl font-bold text-orange text-center lg:text-left">
            Sobre Nós
          </h1>

          <p>
            Tudo começou com uma xícara de café em uma tarde comum.
          </p>

          <p>
            A fundadora da Life Coffee, Marina Oliveira, sempre acreditou que os
            melhores momentos da vida acontecem nos detalhes: uma conversa
            sincera, um sorriso espontâneo, ou simplesmente o aroma de um café
            recém-passado.
          </p>

          <p>
            Em 2021, ela decidiu transformar essa filosofia em realidade e
            criou a Life Coffee — uma cafeteria feita para pessoas que valorizam
            o agora. Aqui, cada grão é escolhido com carinho, cada receita é
            pensada para despertar memórias, e cada cliente é tratado como parte
            da casa.
          </p>

          <p>
            Mais do que servir café, nós servimos pausas. Aquelas que
            recarregam, que inspiram, que conectam.
          </p>

          <p>
            Se você procura um lugar onde o tempo desacelera e o sabor te
            abraça, seja bem-vindo à Life Coffee — onde a vida acontece entre
            goles e bons encontros.
          </p>
        </div>

      </div>
    </section>
  );
}
