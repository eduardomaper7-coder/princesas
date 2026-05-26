const treatments = [
  {
    name: 'Manicura clásica',
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Manicura semipermanente',
    image:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Pedicura estética',
    image:
      'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Pedicura completa',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Diseño de uñas',
    image:
      'https://images.unsplash.com/photo-1599206676335-193c82b13c9e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Uñas acrílicas',
    image:
      'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Uñas de gel',
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Retirada de esmalte',
    image:
      'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=800&q=80',
    note: 'Cuidado suave de la uña natural',
  },
  {
    name: 'Decoración personalizada',
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
    note: 'Nail art y acabados especiales',
  },
]

const AllTreatments = () => {
  return (
    <main className="bg-[#fff0f8] pt-32 pb-20">
      <section className="mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <span className="inline-flex rounded-full bg-[#c1008f] px-5 py-2 text-sm font-bold text-white">
            Manicura y pedicura en Villaverde
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-[#7a0057] sm:text-5xl">
            Servicios de belleza
          </h1>

          <p className="mt-5 text-lg leading-8 text-neutral-700">
            Consulta nuestros servicios más habituales. Para recibir una
            atención personalizada, contacta con Princesas Salón y reserva tu
            cita.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment, index) => (
            <article
              key={index}
              className="overflow-hidden rounded-3xl bg-white shadow-[0_10px_30px_rgba(193,0,143,0.10)] transition hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(193,0,143,0.16)]"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={treatment.image}
                  alt={`${treatment.name} en Villaverde - Princesas Salón`}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#7a0057]">
                    {treatment.name}
                  </h2>

                  {treatment.note && (
                    <p className="mt-1 text-sm font-semibold text-neutral-500">
                      {treatment.note}
                    </p>
                  )}
                </div>

                <a
                  href="/#contacto"
                  className="mt-6 inline-flex font-bold text-[#c1008f] transition hover:text-[#8a005f]"
                >
                  Más información →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-5xl rounded-3xl bg-white px-8 py-10 text-center shadow-[0_10px_30px_rgba(193,0,143,0.10)]">
          <h2 className="text-3xl font-extrabold text-[#7a0057]">
            ¿Quieres otro servicio?
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-neutral-700">
            Si buscas un servicio adicional que no aparece en esta página,
            consúltanos sin compromiso. Te atenderemos personalmente en nuestro
            salón o llamando al{' '}
            <a
              href="tel:641858304"
              className="inline-block whitespace-nowrap font-extrabold text-[#c1008f] hover:underline"
            >
              641 858 304
            </a>
            .
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/#contacto"
              className="rounded-xl bg-[#c1008f] px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-[#8a005f]"
            >
              Más información
            </a>

            <a
              href="tel:641858304"
              className="rounded-xl border-2 border-[#c1008f] px-8 py-4 text-lg font-bold text-[#c1008f] transition hover:bg-[#c1008f] hover:text-white"
            >
              Llamar ahora
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AllTreatments