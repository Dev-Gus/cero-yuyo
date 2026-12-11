export function configuredKey(value: string): boolean {
  return /^[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i.test(value.trim()) &&
    !/^0+(?:-0+)*$/.test(value.trim());
}

export function quoteFieldError(value: string, type: string, required: boolean): string {
  const text = value.trim();
  if (!text) return required ? 'Completá este campo.' : '';
  if (type === 'tel' && (!/^[+\d\s().-]+$/.test(text) || !/^\d{7,15}$/.test(text.replace(/\D/g, '')))) {
    return 'Ingresá un teléfono de 7 a 15 dígitos.';
  }
  return '';
}
