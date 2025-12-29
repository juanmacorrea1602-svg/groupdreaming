# Comandos para integrar con Git y GitHub

# 1. Limpia y prepara el archivo README.md (Opcional, el asistente ya lo hizo)
echo "# group-dreaming" > README.md

# 2. Inicializa el repositorio de Git en tu proyecto local
git init

# 3. Agrega el primer archivo para registrarlo en el historial
git add README.md

# 4. Crea el primer "commit" (una foto del estado actual del código)
git commit -m "first commit"

# 5. Renombra la rama principal a "main" (es la convención actual)
git branch -M main

# 6. Conecta tu repositorio local con el repositorio remoto que creaste en GitHub
# (Reemplaza la URL si es diferente)
git remote add origin https://github.com/juanmacorrea1602-svg/group-dreaming.git

# 7. Sube tu código a GitHub por primera vez
git push -u origin main
