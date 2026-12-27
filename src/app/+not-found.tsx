import { Redirect } from 'expo-router';

// Adresse inconnue : retour à l'accueil, le seul écran de l'app.
// Sur GitHub Pages, cette page devient 404.html (voir .github/workflows/demo.yml).
export default function NotFoundScreen() {
  return <Redirect href="/" />;
}
