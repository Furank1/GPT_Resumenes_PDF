import { useState } from 'react'

export default function Registro({ onIrLogin }) {
  const [mostrarPassword, setMostrarPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: conectar con el backend
  }

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col md:flex-row antialiased selection:bg-secondary-container selection:text-on-secondary-container">

      {/* Panel izquierdo: marca */}
      <div className="hidden md:flex md:w-5/12 lg:w-1/2 relative overflow-hidden bg-primary items-end">
        {/* Imagen de fondo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCfUtAGBr0PBzNFveww9jid25KDwKm2XZ_ODR8n8BHRBLMk1L09uaWZRbwsmgIzSaiDVM9O_H97pCBFd4Ccvg9xghjhHCkzGD6iYgEsoKpPUE2HF5UtepXzO-_PmHN3R5cyBLMOP07PpBJnwG4L-by6wQLcqLRccNgKJ9-EjI8b9547rcws5-KX79LRYT3d6r8NwSznuVzLyGdXUr4aE6Y4oKDNG2bWNN1vXvrCvc2K7j1EWQPMEscQglypR4O3UMB4jjhozlYu1w')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary-container/80 to-transparent" />
        <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />

        {/* Geometría cinética */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary-container rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute top-1/2 right-0 w-72 h-72 bg-tertiary-container rounded-full mix-blend-multiply filter blur-3xl opacity-40" />

        {/* Contenido */}
        <div className="relative z-10 p-12 lg:p-20 w-full flex flex-col h-full justify-between">
          <div className="flex items-center gap-1 mt-4">
            <span className="text-secondary-fixed font-black tracking-tighter text-3xl">UTALCA</span>
            <span className="text-on-primary font-medium tracking-tight text-xl">Académico</span>
          </div>

          <div className="mb-12 max-w-lg">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface/10 backdrop-blur-md rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-secondary-fixed" />
              <span className="text-on-primary font-label text-xs uppercase tracking-widest">El Pulso Académico</span>
            </div>
            <h1 className="text-on-primary font-display font-bold text-5xl lg:text-6xl tracking-tight leading-[1.1] mb-6">
              Conecta con<br />tu futuro.
            </h1>
            <p className="text-primary-fixed text-lg lg:text-xl font-light leading-relaxed">
              La plataforma diseñada para potenciar tu experiencia universitaria. Gestiona, descubre y avanza con total claridad.
            </p>
          </div>
        </div>
      </div>

      {/* Panel derecho: formulario */}
      <div className="w-full md:w-7/12 lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 bg-surface min-h-screen">
        <div className="w-full max-w-md bg-surface-container-lowest rounded-xl p-8 sm:p-10 shadow-[0_32px_64px_rgba(0,35,77,0.04)] relative overflow-hidden">
          {/* Barra de acento dorado */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-secondary" />

          {/* Encabezado */}
          <div className="mb-10 mt-2">
            <h2 className="font-display font-bold text-3xl text-primary tracking-tight">Crear Cuenta</h2>
            <p className="text-on-surface-variant mt-3 text-sm leading-relaxed">
              Ingresa tus datos para registrarte como nuevo estudiante en la plataforma.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Nombre completo */}
            <div className="space-y-2">
              <label
                htmlFor="nombre"
                className="block font-label text-[11px] uppercase tracking-[0.05em] text-on-surface-variant font-medium ml-1"
              >
                Nombre Completo
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                required
                placeholder="Ej: Camila Rojas"
                className="w-full bg-surface-container-highest text-on-surface text-base rounded-xl px-5 py-4 focus:outline-none focus:ring-0 focus:bg-primary-fixed/30 transition-all placeholder:text-outline-variant font-body"
              />
            </div>

            {/* Correo institucional */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block font-label text-[11px] uppercase tracking-[0.05em] text-on-surface-variant font-medium ml-1"
              >
                Correo Institucional
              </label>
              <div className="relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="usuario@alumnos.utalca.cl"
                  className="w-full bg-surface-container-highest text-on-surface text-base rounded-xl px-5 py-4 pr-12 focus:outline-none focus:ring-0 focus:bg-primary-fixed/30 transition-all placeholder:text-outline-variant font-body"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-6 h-6 rounded-full bg-surface-container text-primary pointer-events-none">
                  <span className="material-symbols-outlined text-[14px]">school</span>
                </div>
              </div>
            </div>

            {/* Contraseña */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block font-label text-[11px] uppercase tracking-[0.05em] text-on-surface-variant font-medium ml-1"
              >
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={mostrarPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  className="w-full bg-surface-container-highest text-on-surface text-base rounded-xl px-5 py-4 pr-12 focus:outline-none focus:ring-0 focus:bg-primary-fixed/30 transition-all placeholder:text-outline-variant font-body"
                />
                <button
                  type="button"
                  onClick={() => setMostrarPassword(!mostrarPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors focus:outline-none"
                >
                  <span className="material-symbols-outlined text-xl">
                    {mostrarPassword ? 'visibility' : 'visibility_off'}
                  </span>
                </button>
              </div>
              <p className="text-[11px] text-outline ml-1 mt-1">Mínimo 8 caracteres, incluyendo un número.</p>
            </div>

            {/* Botón enviar */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full relative overflow-hidden bg-gradient-to-r from-primary-container to-primary text-on-primary rounded-xl px-6 py-4 font-headline font-bold text-lg shadow-[0_8px_32px_rgba(0,35,77,0.1)] hover:shadow-[0_16px_48px_rgba(0,35,77,0.15)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 group/btn"
              >
                <span>Registrarse</span>
                <span className="material-symbols-outlined text-secondary-fixed group-hover/btn:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center pt-6 border-t border-surface-container-highest/50">
            <p className="text-sm text-on-surface-variant font-body">
              ¿Ya tienes cuenta?{' '}
              <button
                onClick={onIrLogin}
                className="font-headline font-bold text-primary hover:text-secondary transition-colors ml-1"
              >
                Inicia sesión
              </button>
            </p>
          </div>
        </div>

        {/* Logo móvil */}
        <div className="absolute top-8 left-8 md:hidden flex items-center gap-1">
          <span className="text-primary font-black tracking-tighter text-2xl">UTALCA</span>
        </div>
      </div>
    </div>
  )
}
