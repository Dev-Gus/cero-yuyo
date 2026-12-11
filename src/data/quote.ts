// Public configuration: replace BOTH placeholders, then rebuild.
// Enable hCaptcha in the destination form's Web3Forms dashboard as well.
export const quoteConfig = {
  web3formsKey: 'REPLACE_WITH_WEB3FORMS_KEY',
  hcaptchaSiteKey: 'REPLACE_WITH_HCAPTCHA_SITE_KEY',
};

export const quoteIntro = 'Hola, quiero pedir un presupuesto.';

export const quoteFields = [
  { id: 'name', label: 'Nombre', type: 'text', required: true },
  { id: 'phone', label: 'Teléfono', type: 'tel', required: true },
  { id: 'service', label: 'Servicio', type: 'select', required: true, options: [
    'Corte de pasto', 'Bordeado', 'Desmalezado', 'Poda de arbustos y árboles chicos', 'Otro',
  ] },
  { id: 'zone', label: 'Barrio o zona', type: 'text', required: true },
  { id: 'message', label: 'Mensaje', type: 'textarea', required: false },
] as const;
