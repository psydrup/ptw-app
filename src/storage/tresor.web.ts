/**
 * Im Browser gibt es keinen sicheren Schlüsselspeicher. Die Einträge bleiben
 * dort unverschlüsselt im Browserspeicher; verschlüsselt wird nur in der Handy-App.
 */
export const schluesselDa = async () => true;
export const verschluesseln = async (text: string) => text;
export const entschluesseln = async (roh: string) => roh;
