# Asistente de Consultas Médicas

SaaS que ayuda a los doctores a generar resúmenes de pacientes, acciones siguientes y correos amigables a partir de sus notas de visita, usando IA.

## Funcionalidades

- **Formulario de consulta** para introducir notas del paciente.
- **Generación con IA** de resúmenes para expedientes, próximos pasos para el doctor y borradores de correo para el paciente.
- **Autenticación** con Clerk (sign in / sign out).
- **Control de suscripción**: solo los usuarios con plan premium acceden al generador.
- **Backend en Python** con FastAPI, protegido con JWT de Clerk.
- **Transmisión en tiempo real** de la respuesta de la IA (SSE).

## Stack

- Next.js 16 + TypeScript + Tailwind CSS v4
- Clerk (auth + billing)
- FastAPI + Google GenAI (Gemini)

## Configuración

Copia `.env.example` a `.env.local` y rellena las variables:

```bash
cp .env.example .env.local
```

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
CLERK_JWKS_URL=
GOOGLE_API_KEY=
```

## Desarrollo

```bash
# Frontend
npm install
npm run dev

# Backend
pip install -r requirements.txt
uvicorn api.index:app --reload
```
