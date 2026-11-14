// Déclare les imports de fichiers CSS (ex. `import "@/global.css"`) pour TypeScript.
// Expo fournit cette déclaration dans expo-env.d.ts, mais ce fichier est généré en local et ignoré par git :
// sans celui-ci, la vérification des types échoue sur la CI.
declare module "*.css";
