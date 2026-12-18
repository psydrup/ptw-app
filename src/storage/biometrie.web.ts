/** Im Browser gibt es kein Entsperren per Face ID oder Fingerabdruck. */
export const biometrieVerfuegbar = async () => false;
export const biometrieAn = async () => false;
export const biometrieSetzen = async (_an: boolean) => {};
export const biometrieEntsperren = async (_grund: string, _abbrechen: string) =>
  false;
