# Portafolio Personal - José Villa

Portafolio web profesional desarrollado con Next.js 16, TypeScript y Tailwind CSS.

## 🚀 Características

- **Diseño Minimalista**: Interfaz limpia y profesional
- **100% Responsive**: Optimizado para todos los dispositivos
- **SEO Optimizado**: Meta tags completos y estructura semántica
- **Navegación Suave**: Scroll suave entre secciones
- **Formulario de Contacto**: Sistema de contacto integrado

## 🛠️ Tecnologías

- [Next.js 16](https://nextjs.org/) - Framework React
- [TypeScript](https://www.typescriptlang.org/) - Tipado estático
- [Tailwind CSS](https://tailwindcss.com/) - Framework de CSS
- [Vercel](https://vercel.com/) - Hosting y deployment

## 📦 Instalación Local

```bash
# Navegar al directorio
cd portfolio

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
```

El sitio estará disponible en [http://localhost:3000](http://localhost:3000)

## 🚀 Deploy en Vercel

### Opción 1: Deploy desde GitHub (Recomendado)

1. **Subir el código a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <tu-repositorio-github>
   git push -u origin main
   ```

2. **Conectar con Vercel**
   - Ve a [vercel.com](https://vercel.com)
   - Haz clic en "Add New Project"
   - Importa tu repositorio de GitHub
   - Vercel detectará automáticamente que es un proyecto Next.js
   - Haz clic en "Deploy"

### Opción 2: Deploy con Vercel CLI

1. **Instalar Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login en Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd portfolio
   vercel
   ```

4. **Deploy a Producción**
   ```bash
   vercel --prod
   ```

## 📝 Personalización

### Actualizar Información Personal

1. **Hero Section** (`components/Hero.tsx`)
   - Actualiza nombre, título y descripción
   - Enlaces a redes sociales

2. **About Section** (`components/About.tsx`)
   - Modifica la descripción personal
   - Actualiza habilidades técnicas

3. **Projects Section** (`components/Projects.tsx`)
   - Agrega o modifica proyectos
   - Actualiza tecnologías utilizadas

4. **Experience Section** (`components/Experience.tsx`)
   - Actualiza experiencia laboral
   - Modifica logros y responsabilidades

5. **Contact Section** (`components/Contact.tsx`)
   - Actualiza información de contacto
   - Integra servicio de email (opcional)

### Cambiar Imagen de Perfil

Reemplaza el archivo `public/profile.jpg` con tu foto.

### Actualizar Meta Tags SEO

Edita el archivo `app/layout.tsx` para actualizar:
- Title
- Description
- Keywords
- Open Graph tags

## 🎨 Personalizar Estilos

Los estilos se manejan con Tailwind CSS. Para personalizar:

1. **Colores**: Edita `tailwind.config.ts`
2. **Fuentes**: Actualiza en `app/layout.tsx`
3. **Estilos globales**: Modifica `app/globals.css`

## 📧 Configurar Formulario de Contacto

El formulario actualmente es solo UI. Para hacerlo funcional:

### Opción 1: Resend (Recomendado para Vercel)

```bash
npm install resend
```

Crea `/app/api/contact/route.ts`:

```typescript
import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const { name, email, message } = await request.json();

  try {
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'tu@email.com',
      subject: `Nuevo mensaje de ${name}`,
      html: `<p><strong>De:</strong> ${name} (${email})</p><p>${message}</p>`
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
```

### Opción 2: EmailJS (Gratis, sin backend)

1. Crea cuenta en [EmailJS](https://www.emailjs.com/)
2. Instala: `npm install @emailjs/browser`
3. Actualiza `components/Contact.tsx`

### Opción 3: Formspree (Simple)

1. Crea cuenta en [Formspree](https://formspree.io/)
2. Actualiza el action del form con tu endpoint

## 📊 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar servidor de producción
npm start

# Linter
npm run lint
```

## 📄 Estructura del Proyecto

```
portfolio/
├── app/
│   ├── layout.tsx        # Layout principal con SEO
│   ├── page.tsx          # Página principal
│   └── globals.css       # Estilos globales
├── components/
│   ├── Navbar.tsx        # Navegación
│   ├── Hero.tsx          # Sección Hero
│   ├── About.tsx         # Sobre Mí
│   ├── Projects.tsx      # Proyectos
│   ├── Experience.tsx    # Experiencia
│   ├── Contact.tsx       # Contacto
│   └── Footer.tsx        # Footer
├── public/
│   └── profile.jpg       # Foto de perfil
└── README.md
```

## 🌟 Mejoras Futuras

- [ ] Integrar servicio de email real
- [ ] Agregar modo oscuro
- [ ] Implementar blog
- [ ] Agregar animaciones con Framer Motion
- [ ] Implementar i18n (multi-idioma)
- [ ] Agregar más proyectos
- [ ] Integrar Google Analytics

## 📝 Licencia

Este proyecto es de código abierto y está disponible para uso personal.

## 👤 Autor

**José Villa**
- LinkedIn: [josevillah](https://www.linkedin.com/in/josevillah/)
- GitHub: [@josevillah](https://github.com/josevillah)

---

Desarrollado con ❤️ usando Next.js
