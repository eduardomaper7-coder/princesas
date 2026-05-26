import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
  FaWhatsapp,
} from 'react-icons/fa'

const ContactSection = () => {
  return (
    <section id="contacto" className="scroll-mt-28 bg-[#fff0f8] py-24">
      <div className="mx-auto max-w-4xl px-4">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold text-[#7a0057] sm:text-4xl">
            Contacto
          </h2>

          <p className="mt-4 text-lg leading-8 text-neutral-600">
            Estamos aquí para ayudarte. Contacta con Princesas Salón para
            reservar tu cita de manicura, pedicura o belleza.
          </p>
        </div>

        <div className="space-y-5">
          
          {/* Dirección */}
          <div className="flex gap-5 rounded-xl bg-white px-6 py-6 shadow-[0_10px_30px_rgba(193,0,143,0.08)]">
            <div className="pt-1 text-xl text-[#c1008f]">
              <FaMapMarkerAlt />
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#7a0057]">
                Dirección
              </h3>

              <p className="mt-2 text-lg text-neutral-600">
                Calle del Dr. Martín Arévalo, 43, Villaverde, 28021 Madrid
              </p>
            </div>
          </div>

          {/* Teléfono */}
          <div className="flex gap-5 rounded-xl bg-white px-6 py-6 shadow-[0_10px_30px_rgba(193,0,143,0.08)]">
            <div className="pt-1 text-xl text-[#c1008f]">
              <FaPhoneAlt />
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#7a0057]">
                Teléfono
              </h3>

              <a
                href="tel:641858304"
                className="mt-2 block whitespace-nowrap text-lg text-neutral-600 transition hover:text-[#c1008f]"
              >
                641 858 304
              </a>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="flex gap-5 rounded-xl bg-white px-6 py-6 shadow-[0_10px_30px_rgba(193,0,143,0.08)]">
            <div className="pt-1 text-xl text-[#c1008f]">
              <FaWhatsapp />
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#7a0057]">
                WhatsApp
              </h3>

              <a
                href="https://wa.me/34641858304"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block whitespace-nowrap text-lg text-neutral-600 transition hover:text-[#c1008f]"
              >
                641 858 304
              </a>
            </div>
          </div>

          {/* Horario */}
          <div className="flex gap-4 rounded-xl bg-white px-4 py-6 shadow-[0_10px_30px_rgba(193,0,143,0.08)] sm:gap-5 sm:px-6">
            <div className="pt-1 text-xl text-[#c1008f]">
              <FaClock />
            </div>

            <div className="w-full min-w-0">
              <h3 className="text-xl font-bold text-[#7a0057]">
                Horario
              </h3>

              <div className="mt-4 space-y-4 text-base text-neutral-700 sm:text-lg">
                {[
                  ['Lunes', '10:00–14:00 / 17:00–20:00'],
                  ['Martes', '10:00–14:00 / 17:00–20:00'],
                  ['Miércoles', '10:00–14:00 / 17:00–20:00'],
                  ['Jueves', '10:00–14:00 / 17:00–20:00'],
                  ['Viernes', '10:00–14:00 / 17:00–20:00'],
                  ['Sábado', '10:00–14:00 / 17:00–20:00'],
                  ['Domingo', 'Cerrado'],
                ].map(([day, hours]) => (
                  <div
                    key={day}
                    className="flex flex-col border-b border-[#f9d8ee] pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <span className="font-semibold text-[#7a0057]">
                      {day}
                    </span>

                    <span className="mt-1 leading-7 text-neutral-700 sm:mt-0 sm:text-right">
                      {hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ContactSection