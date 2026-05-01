import { useState } from 'react'

export default function Login({ onIrRegistro }) {
  const [mostrarPassword, setMostrarPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: conectar con el backend
  }

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen relative flex items-start justify-center p-4 md:p-8">

      {/* Fondo con efecto de momentum */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          alt="Fondo decorativo abstracto"
          className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLjhKOzOYVYSWhktQKnG5-5fHFnEFIZaYpzaNp6QbxoWMpSRwvnBppshjIkt1amAuDm5k0M_xT8NeyY1ZOL9WiYhpmAKFoLAovEX0Zw0FxXgzZJExCnjZ3t3y-o2HUCS0LvG_o35CSGT_POFdLbpsuecR41PmuDml1mvvdvdq9xqaQrVPMyBvvPY3bRIyiRDWB5LlzHGCKXuBxHYnzGNxNbUAFRwHu4psfLGGfyt4C0z8kY7BG6caYETTmSElUUAMcqdYfpBDxeQ"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed/40 via-surface/80 to-surface-container-low/90 backdrop-blur-2xl" />
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary-fixed blur-[120px] opacity-60" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary-fixed blur-[100px] opacity-20" />
      </div>

      {/* Tarjeta principal asimétrica */}
      <main className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 bg-surface-container-lowest/80 backdrop-blur-xl rounded-[2rem] shadow-[0_32px_80px_rgba(0,35,77,0.06)] my-8">

        {/* Panel izquierdo: editorial */}
        <div className="hidden lg:flex lg:col-span-5 relative bg-primary-container p-12 flex-col justify-between overflow-hidden">
          <img
            alt="Edificio campus universitario"
            className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDv3Q8GtYBDwwDEWgFXl65d3GIFgLmO2iYq03GbSEDDY4Wro7pWOtv8JIW-kJLqZiT9gdCcv1cS3noePcYEOuDz3D8qGIb8nf6xZAwwFF1yHYS12jc0-T9bezA3EbtzMTosruQTNc6kSgR-qMBuT_uKJzER91rC7saQxCgxmwCyTo5AV1Zeps179JDLhTXEyw_yA1m1t5uDSQj_eNZ_G0OgbwaID2IvF3EuGSGsqP-p9FUbV4jZ4mEJQONkNmpV1KiBX0UBg-hFOQ"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />

          {/* Logo */}
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary-fixed rounded-xl flex items-center justify-center shadow-[0_8px_16px_rgba(115,92,0,0.2)]">
                <span
                  className="material-symbols-outlined text-on-secondary-fixed text-2xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  account_balance
                </span>
              </div>
              <span className="font-display font-black text-on-primary tracking-tighter text-2xl">UTALCA</span>
            </div>
          </div>

          {/* Tagline */}
          <div className="relative z-10 mt-24">
            <div className="w-12 h-1.5 bg-secondary mb-6 rounded-full" />
            <h1 className="font-display font-bold text-4xl text-on-primary leading-tight tracking-tight mb-4">
              Impulsa tu<br />futuro académico.
            </h1>
            <p className="font-body text-primary-fixed text-lg leading-relaxed max-w-sm">
              Accede a tus recursos, gestiona tu progreso y mantén el ritmo de tu aprendizaje en un solo lugar.
            </p>
          </div>
        </div>

        {/* Panel derecho: formulario */}
        <div className="col-span-1 lg:col-span-7 flex flex-col justify-center py-10 px-8 sm:px-14 lg:px-20 bg-surface-container-lowest rounded-[2rem]">
          <div className="max-w-md w-full mx-auto">

            {/* Marca móvil */}
            <div className="flex items-center gap-2 mb-10 lg:hidden">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-on-primary text-xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  account_balance
                </span>
              </div>
              <span className="font-display font-black text-primary tracking-tighter text-xl">UTALCA</span>
            </div>

            {/* Encabezado */}
            <div className="mb-12 relative">
              <div className="absolute -left-4 top-1 w-1 h-8 bg-secondary rounded-r-full lg:hidden" />
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary tracking-tight mb-3">
                Iniciar Sesión
              </h2>
              <p className="font-body text-on-surface-variant text-base">
                Ingresa tus credenciales institucionales para acceder a tu panel de estudio.
              </p>
            </div>

            {/* Formulario */}
            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Correo */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="font-label text-xs font-semibold tracking-[0.05em] uppercase text-on-surface-variant ml-1"
                >
                  Correo Institucional
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-outline-variant group-focus-within:text-primary transition-colors">
                      mail
                    </span>
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="usuario@alumnos.utalca.cl"
                    className="w-full bg-surface-container-highest text-on-surface placeholder:text-outline/70 rounded-lg pl-12 pr-4 py-4 outline-none focus:bg-primary-fixed/30 transition-colors font-body"
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="font-label text-xs font-semibold tracking-[0.05em] uppercase text-on-surface-variant ml-1"
                >
                  Contraseña
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-outline-variant group-focus-within:text-primary transition-colors">
                      lock
                    </span>
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={mostrarPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    className="w-full bg-surface-container-highest text-on-surface placeholder:text-outline/70 rounded-lg pl-12 pr-12 py-4 outline-none focus:bg-primary-fixed/30 transition-colors font-body"
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarPassword(!mostrarPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-outline hover:text-on-surface-variant transition-colors focus:outline-none"
                  >
                    <span className="material-symbols-outlined">
                      {mostrarPassword ? 'visibility' : 'visibility_off'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Recordar + recuperar */}
              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5 bg-surface-container-highest rounded flex-shrink-0 group-hover:bg-surface-variant transition-colors">
                    <input type="checkbox" className="peer opacity-0 absolute w-full h-full cursor-pointer" />
                    <span
                      className="material-symbols-outlined text-[16px] text-on-primary opacity-0 peer-checked:opacity-100 peer-checked:text-primary transition-opacity"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check
                    </span>
                  </div>
                  <span className="font-body text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                    Mantener sesión
                  </span>
                </label>
                <a href="#" className="font-body text-sm font-medium text-primary hover:text-secondary transition-colors">
                  ¿Recuperar Clave?
                </a>
              </div>

              {/* Botón enviar */}
              <button
                type="submit"
                className="w-full relative overflow-hidden group bg-gradient-to-br from-primary-container to-primary text-on-primary rounded-xl py-4 px-8 font-display font-bold text-lg tracking-wide shadow-[0_8px_24px_rgba(0,35,77,0.1)] hover:shadow-[0_16px_40px_rgba(0,35,77,0.15)] transition-all duration-300 transform hover:-translate-y-1"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Entrar
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              </button>

              {/* Enlace a registro */}
              <div className="text-center pt-2 border-t border-outline-variant/40">
                <p className="text-sm text-on-surface-variant font-body">
                  ¿No tienes cuenta?{' '}
                  <button
                    type="button"
                    onClick={onIrRegistro}
                    className="font-headline font-bold text-primary hover:text-secondary transition-colors ml-1"
                  >
                    Regístrate
                  </button>
                </p>
              </div>
            </form>

          </div>
        </div>
      </main>
    </div>
  )
}
