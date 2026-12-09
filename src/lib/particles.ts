const DEFAULT_TARGET_HALF_WIDTH = 2.4;
const DEFAULT_TARGET_HALF_HEIGHT = 1.5;

/**
 * Calcule l'échelle uniforme qui fait tenir un texte échantillonné dans le cadre
 * de la caméra, en préservant son ratio largeur/hauteur.
 */
export function computeTextScale(
  maxX: number,
  maxY: number,
  targetHalfWidth = DEFAULT_TARGET_HALF_WIDTH,
  targetHalfHeight = DEFAULT_TARGET_HALF_HEIGHT
): number {
  if (maxX <= 0 || maxY <= 0) return 0;
  return Math.min(targetHalfWidth / maxX, targetHalfHeight / maxY);
}
