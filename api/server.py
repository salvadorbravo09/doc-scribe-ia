import os
from pathlib import Path
from fastapi import FastAPI, Depends
from fastapi.responses import StreamingResponse, FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fastapi_clerk_auth import ClerkConfig, ClerkHTTPBearer, HTTPAuthorizationCredentials
from google import genai
from google.genai import types

# Inicializar el cliente de FastAPI
app = FastAPI()

# Configurar CORS para permitir solicitudes desde el frontend
app.add_middleware(
  CORSMiddleware,
  allow_origins=["*"],
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)

# Configurar Clerk con la URL de JWKS obtenida de las variables de entorno
clerk_config = ClerkConfig(
  jwks_url=os.getenv("CLERK_JWKS_URL")
)

# Crear el guard de autenticación de Clerk
clerk_guard = ClerkHTTPBearer(clerk_config)

# Definir el modelo de respuesta para la API
class Visit(BaseModel):
  patient_name: str
  date_of_visit: str
  notes: str

# Prompt personalizado para el modelo de GenAI (System Instruction)
# Son las instrucciones generales que se le dan al modelo para guiar su comportamiento en la generación de contenido.
system_prompt = """
Se le proporcionan las notas escritas por un medico de la visita de un paciente.
Su trabajo consiste en resumir la visita para el medico y enviarle un correo electronico.
Responda con exactamente tres secciones con los encabezados:
### Resumen de la visita para el historial medico.
### Proximos pasos para el medico.
### Borrador del correo electronico para el paciente en un lenguaje comprensible.
"""

# Funcion para generar el prompt del usuario a partir de los datos de la visita.
# Toma los datos de la visita y los formatea en un texto claro para que la IA sepa sobre que debe trabajar.
def user_prompt_for(visit: Visit) -> str:
  return f"""Crea el resumen, los proximos pasos y el borrador del correo electronico para:
  - Nombre del paciente: {visit.patient_name}
  - Fecha de la visita: {visit.date_of_visit}
  - Notas de la visita: {visit.notes}
  """

# Inicializar el cliente de GenAI
client = genai.Client()

# Endpoint de la API para procesar la consulta de la visita y generar el resumen.
@app.post("/api/consultation")
def consultation_summary(visit: Visit, creds: HTTPAuthorizationCredentials = Depends(clerk_guard)):
  user_id = creds.decoded["sub"] # Obtener el ID del usuario autenticado
  user_prompt = user_prompt_for(visit)
  
  # Obtener el stream de Gemini
  stream = client.models.generate_content_stream(
    model="gemini-2.5-flash-lite",
    contents=user_prompt, # pasamos directamente el texto del usuario
    config=types.GenerateContentConfig(
      system_instruction=system_prompt, # pasamos el system prompt personalizado
    )
  )
  
  # Creamos la funcion generadora interna para enviar los fragmentos de texto a medida que llegan
  def event_stream():
    for chunk in stream:
      text = chunk.text
      if text:
        # Formateamos el texto como un evento SSE
        for line in text.split("\n"):
          yield f"data: {line}\n"
        yield "\n"
        
  # Retornar la respuesta pasandole la funcion generadora
  return StreamingResponse(event_stream(), media_type="text/event-stream")

# Endpoint de salud para verificar que la API esta funcionando correctamente.
@app.get("/health")
def health_check():
  return {"status": "healthy"}

# Cuando se accede a la raiz del servidor, se sirve el archivo index.html desde la carpeta static si existe.
static_path = Path("static")
if static_path.exists():
  @app.get("/")
  async def serve_root():
    return FileResponse(static_path / "index.html")
  
  app.mount("/", StaticFiles(directory="static", html=True), name="static")