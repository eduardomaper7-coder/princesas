const Navbar = () => {
  return (
    <>
      <div className="fixed top-0 z-50 w-full bg-[#7a0057] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-3 py-1 text-center text-[11px] sm:text-sm">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Calle+del+Dr.+Martín+Arévalo+43+Villaverde+28021+Madrid"
            target="_blank"
            rel="noopener noreferrer"
            className="truncate hover:underline"
          >
            📍 Calle del Dr. Martín Arévalo, 43 · Villaverde · Madrid
          </a>
        </div>
      </div>

      <header className="fixed left-0 top-[24px] z-40 w-full border-b border-[#c1008f]/20 bg-white/95 backdrop-blur-md sm:top-[28px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          
          {/* Logo */}
          <a href="#inicio" className="flex min-w-0 items-center">
            <div className="max-w-[280px] leading-tight">
              
              <span className="block text-xs font-extrabold text-[#7a0057] md:hidden">
                PRINCESAS SALÓN
              </span>

              <span className="block text-[11px] font-semibold text-[#c1008f] whitespace-nowrap md:hidden">
                Uñas, belleza y cuidado para ti
              </span>

              <span className="hidden text-sm font-extrabold text-[#7a0057] md:block md:text-xl">
                PRINCESAS SALÓN
              </span>

              <span className="hidden text-sm font-semibold text-[#c1008f] whitespace-nowrap md:block">
                Uñas, belleza y cuidado para ti
              </span>
            </div>
          </a>

          {/* Navegación */}
          <nav className="hidden items-center gap-6 md:flex">
            <a
              href="/#inicio"
              className="text-base font-semibold text-black hover:text-[#c1008f]"
            >
              Inicio
            </a>

            <a
              href="/#servicios"
              className="text-base font-semibold text-black hover:text-[#c1008f]"
            >
              Servicios
            </a>

            <a
              href="/#tarifas"
              className="text-base font-semibold text-black hover:text-[#c1008f]"
            >
              Precios
            </a>

            <a
              href="/#contacto"
              className="text-base font-semibold text-black hover:text-[#c1008f]"
            >
              Contacto
            </a>
          </nav>

          {/* Botón teléfono */}
          <a
            href="tel:641858304"
            className="whitespace-nowrap rounded-lg bg-[#c1008f] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#7a0057] md:px-5 md:py-2.5 md:text-sm"
          >
            📞 <span className="hidden md:inline">Llama al</span> 641 858 304
          </a>
        </div>
      </header>
    </>
  )
}

export default Navbar