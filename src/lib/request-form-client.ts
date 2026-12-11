import { configuredKey, quoteFieldError as requestFieldError } from './quote';

const whatsappUrl = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
const requestWhatsappText = (intro: string, fields: { label: string; value: string }[]) =>
  [intro, ...fields.filter(field => field.value.trim()).map(field => `${field.label}: ${field.value.trim()}`)].join('\n');

interface RequestCaptcha {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  getResponse: (id: string) => string;
}

(() => {
  const form = document.querySelector<HTMLFormElement>('[data-request-form]');
  const tool = form?.closest('[data-request-tool]');
  const button = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
  const status = tool?.querySelector<HTMLElement>('[data-request-status]');
  const fallback = tool?.querySelector<HTMLElement>('[data-request-fallback]');
  const captcha = form?.querySelector<HTMLElement>('[data-request-captcha]');
  const success = tool?.querySelector<HTMLElement>('[data-request-success]');
  const successHeading = success?.querySelector<HTMLElement>('h3');
  const successLink = success?.querySelector<HTMLAnchorElement>('a');
  if (!form || !button || !status || !fallback || !captcha || !success || !successHeading || !successLink) return;

  type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
  const fields = [...form.querySelectorAll<Field>('[data-request-field]')];
  const captchaWindow = window as Window & {
    hcaptcha?: RequestCaptcha;
    siteRequestCaptchaReady?: () => void;
  };
  const idleLabel = button.textContent;
  let sending = false;
  let completed = false;
  let captchaScript: HTMLScriptElement | undefined;
  let widgetId: string | undefined;

  function showStatus(message: string, error = false) {
    status!.textContent = message;
    fallback!.hidden = !error;
  }

  function validate(field: Field): boolean {
    const error = document.getElementById(`${field.id}-error`);
    const message = requestFieldError(field.value, field.dataset.type ?? '', field.required) ||
      (field.validity.valid ? '' : 'Revisá este campo.');
    if (error) { error.textContent = message; error.hidden = !message; }
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !message;
  }

  // Match the reference's manual hCaptcha integration. No provider is contacted
  // until focus, pointer interaction, or a submit event reaches this form.
  function loadCaptcha() {
    if (captchaScript || !hasConfiguration()) return;
    captcha!.hidden = false;
    captchaWindow.siteRequestCaptchaReady = () => {
      try {
        if (!captchaWindow.hcaptcha) throw new Error('Captcha unavailable');
        widgetId = captchaWindow.hcaptcha.render(captcha!, {
          sitekey: captcha!.dataset.sitekey,
          hl: 'es',
          size: 'compact',
          callback: () => showStatus(''),
          'expired-callback': () => showStatus('El hCaptcha venció. Completalo de nuevo.', true),
          'error-callback': () => showStatus('No se pudo cargar hCaptcha. Probá de nuevo o escribime por WhatsApp.', true),
        });
      } catch {
        captchaScript?.remove();
        captchaScript = undefined;
        showStatus('No se pudo cargar hCaptcha. Probá de nuevo o escribime por WhatsApp.', true);
      }
    };
    captchaScript = document.createElement('script');
    captchaScript.src = 'https://js.hcaptcha.com/1/api.js?onload=siteRequestCaptchaReady&render=explicit&recaptchacompat=off';
    captchaScript.async = true;
    captchaScript.defer = true;
    captchaScript.addEventListener('error', () => {
      captchaScript?.remove();
      captchaScript = undefined;
      showStatus('No se pudo cargar hCaptcha. Probá de nuevo o escribime por WhatsApp.', true);
    }, { once: true });
    document.body.append(captchaScript);
  }

  function hasConfiguration() {
    const key = form!.elements.namedItem('access_key');
    return key instanceof HTMLInputElement && configuredKey(key.value) && configuredKey(captcha!.dataset.sitekey ?? '');
  }

  form.noValidate = true;
  button.disabled = false;
  form.addEventListener('focusin', loadCaptcha);
  form.addEventListener('pointerdown', loadCaptcha);
  for (const field of fields) {
    const revalidate = () => { if (field.hasAttribute('aria-invalid')) validate(field); };
    field.addEventListener('input', revalidate);
    field.addEventListener('change', revalidate);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending || completed) return;
    const invalid = fields.filter(field => !validate(field));
    if (invalid.length) {
      showStatus('Revisá los campos marcados antes de enviar.');
      invalid[0]!.focus();
      return;
    }
    const honeypot = form.elements.namedItem('botcheck');
    if (honeypot instanceof HTMLInputElement && honeypot.checked) return;
    if (!hasConfiguration()) {
      showStatus('El formulario todavía no está habilitado. Escribime por WhatsApp para pedir tu presupuesto.', true);
      return;
    }
    loadCaptcha();
    const data = new FormData(form);
    const captchaToken = widgetId === undefined ? '' : captchaWindow.hcaptcha?.getResponse(widgetId)?.trim();
    if (!captchaToken) {
      showStatus('Completá el hCaptcha antes de enviar.', true);
      return;
    }
    data.set('h-captcha-response', captchaToken);
    // Keep the submitted snapshot for WhatsApp even if a control changes while sending.
    const message = requestWhatsappText(form.dataset.whatsappIntro ?? '', fields.map(field => ({
      label: field.dataset.label ?? '', value: String(data.get(field.name) ?? ''),
    })));
    sending = true;
    button.disabled = true;
    button.textContent = 'Enviando…';
    form.setAttribute('aria-busy', 'true');
    showStatus('Enviando tu solicitud…');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: 'POST', headers: { Accept: 'application/json' }, body: data, signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true) throw new Error('Submission failed');
      completed = true;
      successLink.href = whatsappUrl(form.dataset.whatsapp ?? '', message);
      form.reset();
      form.hidden = true;
      success.hidden = false;
      showStatus('');
      successHeading.focus();
    } catch {
      showStatus('No se pudo enviar la solicitud. Probá de nuevo o escribime por WhatsApp.', true);
    } finally {
      window.clearTimeout(timeout);
      // Tokens are single-use, including after an unsuccessful request.
      if (widgetId !== undefined) captchaWindow.hcaptcha?.reset(widgetId);
      const token = form.querySelector('[name="h-captcha-response"]');
      if (token instanceof HTMLTextAreaElement || token instanceof HTMLInputElement) token.value = '';
      sending = false;
      button.disabled = completed;
      button.textContent = idleLabel;
      form.removeAttribute('aria-busy');
    }
  });
})();
