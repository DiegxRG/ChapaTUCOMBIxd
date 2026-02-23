# 🚐 Chapa Tu Combi

¡Bienvenido al código fuente de **Chapa Tu Combi**! Una aplicación móvil desarrollada en React Native (Expo) diseñada para revolucionar el transporte público, integrando choferes, cobradores y usuarios en una misma plataforma.

---

## 📱 Probar la Aplicación (Versión de Prueba)

Si solo quieres ver y probar la aplicación en tu celular sin descargar código, ¡puedes hacerlo usando la app **Expo Go**!

1. Descarga **Expo Go** en tu celular desde la [Play Store (Android)](https://play.google.com/store/apps/details?id=host.exp.exponent) o [App Store (iOS)](https://apps.apple.com/us/app/expo-go/id982107779).
2. Abre este enlace desde tu celular:
   👉 **[https://expo.dev/accounts/diegx/projects/chapa-tu-combi/updates/b69eb8fd-e971-4b24-ba1c-ca4a531e217e]**
3. Da clic en "Open with Expo Go" o escanea el Código QR que aparece en esa página.

---

## 🛠️ Cómo Correr el Proyecto Localmente (Para Desarrolladores)

Si deseas clonar y correr el proyecto en tu propia computadora:

### Requisitos Previos:
- Node.js (versión 18 o superior)
- npm o yarn
- Expo CLI (`npm install -g expo-cli`)

### Instalación:

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/DiegxRG/ChapaTUCOMBIxd.git
   cd chapa-tu-combi
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo:**
   ```bash
   npx expo start -c
   ```

4. **Prueba en tu dispositivo:**
   - Descarga la app **Expo Go** en tu dispositivo físico.
   - Escanea el código QR que aparece en la terminal (asegúrate de estar en la misma red WiFi que tu computadora).
   - *Alternativa:* Si tienes un emulador de Android (Android Studio) o iOS (Xcode Simulator) abierto, presiona `a` o `i` en tu teclado respectivamente.

---

## 🚀 Despliegue (Cómo subir nuevas versiones)

Para compartir una nueva versión sin necesidad de que tus testers descarguen código, utilizamos EAS Update.

```bash
# General una nueva actualización para revisión
npx eas-cli update --branch preview --message "Describe los cambios aquí" --platform android,ios
```
Al finalizar, Expo te arrojará un nuevo enlace y código QR válido mundialmente.

---

## 💻 Tecnologías Utilizadas
- **React Native / Expo** - Framework Frontend para UI y lógica móvil.
- **Expo Router** - Enrutamiento y navegación moderna (*File-based routing*).
- **TypeScript** - Tipado estricto para menor margen de error.
- **Reanimated / Worklets** - Animaciones fluidas de UI.

---

*Hecho con ☕ y ❤️ por el equipo de Chapa Tu Combi.*
