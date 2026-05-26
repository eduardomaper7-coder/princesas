const Location = () => {
  return (
    <section className="bg-[#fff8fc] py-24">
      <div className="mx-auto max-w-7xl px-4 text-center">
        
        {/* Título */}
        <h2 className="text-3xl font-extrabold text-[#7a0057] sm:text-4xl">
          Ven a visitarnos
        </h2>

        {/* Dirección */}
        <p className="mt-6 text-lg font-medium text-neutral-700">
          Calle del Dr. Martín Arévalo, 43, Villaverde, 28021 Madrid
        </p>

        {/* Mapa */}
        <div className="mt-10 overflow-hidden rounded-2xl shadow-[0_10px_40px_rgba(193,0,143,0.10)]">
          <iframe
            src="https://www.google.com/maps?q=Calle%20del%20Dr.%20Mart%C3%ADn%20Ar%C3%A9valo%2043%2C%20Villaverde%2C%2028021%20Madrid&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación Princesas Salón"
          ></iframe>
        </div>

      </div>
    </section>
  )
}

export default Location