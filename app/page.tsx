/* eslint-disable @next/next/no-img-element */
export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] px-6 md:px-12">
      <section className="flex flex-col md:flex-row items-center gap-8 max-w-5xl">
        {/* 🖼️ Foto */}
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-lg border-4 border-blue-500 flex-shrink-0">
          <img
            src="/6661.jpg"
            alt="Foto de Dawinson"
            className="w-full h-full object-cover"
          />
        </div>

        {/* 📝 Descripción */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold mb-3 text-gray-900">
            ¡Hola! Soy <span className="text-blue-600">Dawinson</span> 👋
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed max-w-md">
            Desarrollador web apasionado por crear interfaces limpias, funcionales y
            responsivas. Me encanta trabajar con tecnologías modernas como Next.js,
            Tailwind y MongoDB, siempre buscando mejorar mis habilidades y aprender
            algo nuevo cada día.
          </p>
          <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Contáctame
          </button>
        </div>
      </section>
    </main>
  );
}