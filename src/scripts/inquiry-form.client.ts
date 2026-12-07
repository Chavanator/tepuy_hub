/**
 * Formulario de consulta en 4 pasos.
 * Mantiene los datos en el DOM ante errores, valida en cliente y
 * envía a POST /api/inquiries sin recargar la página.
 */

type FieldControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

interface SummaryItem {
  label: string;
  value: string;
}

interface SummarySection {
  key: string;
  title: string;
  items: SummaryItem[];
}

interface ApiSuccess {
  success: true;
  data: { reference: string };
}

interface ApiFailure {
  success: false;
  error: {
    code: string;
    message: string;
    fields?: Record<string, string>;
  };
}

const form = document.querySelector<HTMLFormElement>('[data-inquiry-form]');

if (form) {
  const dataset = form.dataset;
  const steps = Array.from(form.querySelectorAll<HTMLElement>('[data-form-step]'));
  const progressSteps = Array.from(form.querySelectorAll<HTMLElement>('[data-progress-step]'));
  const progress = form.querySelector<HTMLElement>('[data-form-progress]');
  const body = form.querySelector<HTMLElement>('[data-form-body]');
  const actions = form.querySelector<HTMLElement>('[data-form-actions]');
  const backBtn = form.querySelector<HTMLButtonElement>('[data-form-back]');
  const nextBtn = form.querySelector<HTMLButtonElement>('[data-form-next]');
  const submitBtn = form.querySelector<HTMLButtonElement>('[data-form-submit]');
  const alertBox = form.querySelector<HTMLElement>('[data-form-alert]');
  const alertTitle = form.querySelector<HTMLElement>('[data-form-alert-title]');
  const alertText = form.querySelector<HTMLElement>('[data-form-alert-text]');
  const successPanel = form.querySelector<HTMLElement>('[data-form-success]');
  const successReference = form.querySelector<HTMLElement>('[data-success-reference]');
  const successWhatsapp = form.querySelector<HTMLAnchorElement>('[data-success-whatsapp]');
  const newRequestBtn = form.querySelector<HTMLButtonElement>('[data-new-request]');
  const detailGroups = Array.from(form.querySelectorAll<HTMLElement>('[data-details-group]'));
  const detailsPlaceholder = form.querySelector<HTMLElement>('[data-details-placeholder]');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const submitLabel = submitBtn?.textContent ?? '';
  const submittingLabel = dataset.msgSubmitting ?? submitLabel;

  let currentStep = 1;
  let submitting = false;
  let completed = false;
  let summarySections: SummarySection[] = [];

  function message(key: string): string {
    return dataset[key] ?? '';
  }

  function controls(name: string): FieldControl[] {
    return Array.from(form!.querySelectorAll<FieldControl>(`[name="${name}"]`));
  }

  function getValue(name: string): string {
    const control = controls(name).find((item) => {
      if (item.disabled) return false;
      if (item instanceof HTMLInputElement && (item.type === 'radio' || item.type === 'checkbox')) {
        return false;
      }
      return true;
    });
    return control?.value.trim() ?? '';
  }

  function getCheckedValue(name: string): string {
    const checked = controls(name).find(
      (item) => item instanceof HTMLInputElement && item.checked,
    ) as HTMLInputElement | undefined;
    return checked?.value ?? '';
  }

  function isChecked(name: string): boolean {
    const control = controls(name)[0];
    return control instanceof HTMLInputElement ? control.checked : false;
  }

  function getService(): string {
    return getCheckedValue('service');
  }

  function errorContainer(name: string): HTMLElement | null {
    return form!.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
  }

  function setFieldError(name: string, text: string, focus = false) {
    const error = errorContainer(name);
    if (error) {
      error.textContent = text;
      error.hidden = false;
      if (!error.id) error.id = `inquiry-error-${name}`;
    }

    controls(name).forEach((control) => {
      control.setAttribute('aria-invalid', 'true');
      if (error?.id) {
        const ids = new Set((control.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean));
        ids.add(error.id);
        control.setAttribute('aria-describedby', Array.from(ids).join(' '));
      }
    });

    if (focus) focusField(name);
  }

  function clearFieldError(name: string) {
    const error = errorContainer(name);
    if (error) {
      error.textContent = '';
      error.hidden = true;
    }

    controls(name).forEach((control) => {
      control.removeAttribute('aria-invalid');
      const ids = (control.getAttribute('aria-describedby') ?? '')
        .split(/\s+/)
        .filter((id) => id && !id.startsWith('inquiry-error-'));
      if (ids.length > 0) control.setAttribute('aria-describedby', ids.join(' '));
      else control.removeAttribute('aria-describedby');
    });
  }

  function clearErrors() {
    form!.querySelectorAll<HTMLElement>('[data-error-for]').forEach((error) => {
      error.textContent = '';
      error.hidden = true;
    });
    form!.querySelectorAll<HTMLElement>('[aria-invalid="true"]').forEach((control) => {
      control.removeAttribute('aria-invalid');
      const ids = (control.getAttribute('aria-describedby') ?? '')
        .split(/\s+/)
        .filter((id) => id && !id.startsWith('inquiry-error-'));
      if (ids.length > 0) control.setAttribute('aria-describedby', ids.join(' '));
      else control.removeAttribute('aria-describedby');
    });
  }

  function clearStepErrors(step: number) {
    const section = steps.find((item) => Number(item.dataset.formStep) === step);
    if (!section) return;
    const names = new Set<string>();
    section.querySelectorAll<FieldControl>('[name]').forEach((control) => names.add(control.name));
    names.forEach(clearFieldError);
  }

  function focusField(name: string) {
    const control = controls(name).find((item) => !item.disabled);
    if (!control) return;
    control.focus({ preventScroll: true });
    control.scrollIntoView({
      block: 'center',
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }

  function focusFirstInvalid(step: number) {
    const section = steps.find((item) => Number(item.dataset.formStep) === step);
    if (!section) return;
    const control = section.querySelector<FieldControl>('[aria-invalid="true"]:not([disabled])');
    if (control) {
      control.focus({ preventScroll: true });
      control.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }

  function syncServiceDetails() {
    const service = getService();

    detailGroups.forEach((group) => {
      const active = group.dataset.detailsGroup === service;
      group.hidden = !active;
      group.querySelectorAll<FieldControl>('input, select, textarea').forEach((control) => {
        control.disabled = !active;
      });
    });

    if (detailsPlaceholder) detailsPlaceholder.hidden = Boolean(service);
  }

  function showStep(step: number, focusTitle = true) {
    currentStep = step;

    steps.forEach((section) => {
      section.hidden = Number(section.dataset.formStep) !== step;
    });

    if (backBtn) backBtn.hidden = step === 1;
    if (nextBtn) nextBtn.hidden = step === 4;
    if (submitBtn) submitBtn.hidden = step !== 4;

    progressSteps.forEach((item, index) => {
      const number = index + 1;
      item.classList.toggle('is-active', number === step);
      item.classList.toggle('is-complete', number < step);
      if (number === step) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });

    if (step === 4) updateSummary();

    if (focusTitle) {
      const section = steps.find((item) => Number(item.dataset.formStep) === step);
      const title = section?.querySelector<HTMLElement>('[data-step-title]');
      title?.focus({ preventScroll: true });
      form!.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }

  function validateDate(name: string, required = true): string | null {
    const value = getValue(name);
    if (!value) {
      if (required) setFieldError(name, message('msgRequired'));
      return null;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      setFieldError(name, message('msgDate'));
      return null;
    }
    return value;
  }

  function validateStay(prefix: 'accommodation' | 'camping'): boolean {
    let valid = true;
    const guestField = prefix === 'accommodation' ? 'accommodationGuests' : 'campingGuests';

    const arrival = validateDate(`${prefix}Arrival`);
    const departure = validateDate(`${prefix}Departure`);
    if (!arrival) valid = false;
    if (!departure) valid = false;
    if (arrival && departure && departure <= arrival) {
      setFieldError(`${prefix}Departure`, message('msgDeparture'));
      valid = false;
    }

    const guests = Number.parseInt(getValue(guestField), 10);
    if (!Number.isFinite(guests) || guests < 1) {
      setFieldError(guestField, message('msgGuests'));
      valid = false;
    }

    if (prefix === 'accommodation' && !getCheckedValue('accommodationType')) {
      setFieldError('accommodationType', message('msgRequired'));
      valid = false;
    }

    return valid;
  }

  function validateStep(step: number, focus = true): boolean {
    clearStepErrors(step);
    const service = getService();
    let valid = true;

    if (step === 1) {
      if (!service) {
        setFieldError('service', message('msgService'));
        valid = false;
      }
    }

    if (step === 2) {
      if (service === 'accommodation' || service === 'camping') {
        valid = validateStay(service) && valid;
      }

      if (service === 'climbing') {
        const visitDate = validateDate('visitDate');
        if (!visitDate) valid = false;

        const visitors = Number.parseInt(getValue('visitors'), 10);
        if (!Number.isFinite(visitors) || visitors < 1) {
          setFieldError('visitors', message('msgParticipants'));
          valid = false;
        }
      }

      if (service === 'adventure') {
        if (!getValue('activity')) {
          setFieldError('activity', message('msgActivity'));
          valid = false;
        }

        const preferredDate = validateDate('preferredDate');
        if (!preferredDate) valid = false;

        const participants = Number.parseInt(getValue('participants'), 10);
        if (!Number.isFinite(participants) || participants < 1) {
          setFieldError('participants', message('msgParticipants'));
          valid = false;
        }
      }
    }

    if (step === 3) {
      if (!getValue('fullName')) {
        setFieldError('fullName', message('msgRequired'));
        valid = false;
      }

      const email = getValue('email');
      if (!email) {
        setFieldError('email', message('msgRequired'));
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setFieldError('email', message('msgEmail'));
        valid = false;
      }

      const phone = getValue('phone');
      const digits = phone.replace(/\D/g, '');
      if (!phone) {
        setFieldError('phone', message('msgRequired'));
        valid = false;
      } else if (!/^[+\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
        setFieldError('phone', message('msgPhone'));
        valid = false;
      }
    }

    if (step === 4) {
      if (!isChecked('privacy')) {
        setFieldError('privacy', message('msgPrivacy'));
        valid = false;
      }
    }

    if (!valid && focus) focusFirstInvalid(step);
    return valid;
  }

  function formatDate(value: string): string {
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return value;
    const locale = document.documentElement.lang || 'es';
    return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date);
  }

  function buildSummary(): SummarySection[] {
    const serviceInput = controls('service').find(
      (item) => item instanceof HTMLInputElement && item.checked,
    ) as HTMLInputElement | undefined;

    const sections: SummarySection[] = [];

    sections.push({
      key: 'service',
      title: form!.querySelector<HTMLElement>('[data-summary-list="service"]')?.previousElementSibling?.textContent?.trim() ?? '',
      items: serviceInput
        ? [{ label: serviceInput.dataset.label ?? '', value: serviceInput.dataset.title ?? serviceInput.value }]
        : [],
    });

    const activeGroup = detailGroups.find((group) => !group.hidden);
    const details: SummaryItem[] = [];

    if (activeGroup) {
      activeGroup.querySelectorAll<FieldControl>('input, select, textarea').forEach((control) => {
        if (control.disabled) return;
        const label = control.dataset.label ?? control.name;

        if (control instanceof HTMLInputElement) {
          if (control.type === 'radio') {
            if (!control.checked) return;
            const optionLabel = control.closest('label')?.textContent?.trim() ?? control.value;
            details.push({ label, value: optionLabel });
            return;
          }
          if (control.type === 'checkbox') {
            details.push({ label, value: control.checked ? message('msgYes') : message('msgNo') });
            return;
          }
          const value = control.value.trim();
          if (!value) return;
          details.push({ label, value: control.type === 'date' ? formatDate(value) : value });
          return;
        }

        if (control instanceof HTMLSelectElement) {
          if (!control.value) return;
          const option = control.selectedOptions[0];
          details.push({ label, value: option?.textContent?.trim() ?? control.value });
          return;
        }

        const value = control.value.trim();
        if (value) details.push({ label, value });
      });
    }

    sections.push({
      key: 'details',
      title: form!.querySelector<HTMLElement>('[data-summary-list="details"]')?.previousElementSibling?.textContent?.trim() ?? '',
      items: details,
    });

    const contact: SummaryItem[] = [];
    ['fullName', 'email', 'phone', 'country', 'comments'].forEach((name) => {
      const control = controls(name)[0];
      const value = control?.value.trim() ?? '';
      if (value && control) contact.push({ label: control.dataset.label ?? name, value });
    });

    sections.push({
      key: 'contact',
      title: form!.querySelector<HTMLElement>('[data-summary-list="contact"]')?.previousElementSibling?.textContent?.trim() ?? '',
      items: contact,
    });

    return sections;
  }

  function renderSummary(sections: SummarySection[]) {
    sections.forEach((section) => {
      const list = form!.querySelector<HTMLDListElement>(`[data-summary-list="${section.key}"]`);
      if (!list) return;
      list.replaceChildren();

      if (section.items.length === 0) {
        const row = document.createElement('div');
        row.className = 'summary-row';
        const value = document.createElement('dd');
        value.className = 'summary-value';
        value.textContent = '—';
        row.append(value);
        list.append(row);
        return;
      }

      section.items.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'summary-row';

        const term = document.createElement('dt');
        term.className = 'summary-label';
        term.textContent = item.label;

        const value = document.createElement('dd');
        value.className = 'summary-value';
        value.textContent = item.value;

        row.append(term, value);
        list.append(row);
      });
    });
  }

  function updateSummary() {
    summarySections = buildSummary();
    renderSummary(summarySections);
  }

  function buildWhatsappUrl(reference: string): string {
    const number = dataset.whatsappNumber ?? '51954577301';
    const lines: string[] = [
      dataset.whatsappIntro ?? '',
      `${dataset.referenceLabel ?? 'Reference'}: ${reference}`,
      '',
    ];

    summarySections.forEach((section) => {
      if (section.items.length === 0) return;
      if (section.title) lines.push(section.title);
      section.items.forEach((item) => lines.push(`${item.label}: ${item.value}`));
      lines.push('');
    });

    return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n').trim())}`;
  }

  function showAlert(title: string, text: string) {
    if (!alertBox) return;
    alertBox.hidden = false;
    if (alertTitle) alertTitle.textContent = title;
    if (alertText) alertText.textContent = text;
  }

  function hideAlert() {
    if (alertBox) alertBox.hidden = true;
  }

  function showSuccess(reference: string) {
    completed = true;
    hideAlert();

    if (progress) progress.hidden = true;
    if (body) body.hidden = true;
    if (actions) actions.hidden = true;
    if (successPanel) {
      successPanel.hidden = false;
      successPanel.focus({ preventScroll: true });
      successPanel.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
    }
    if (successReference) successReference.textContent = reference;
    if (successWhatsapp) successWhatsapp.href = buildWhatsappUrl(reference);
  }

  function resetForm() {
    completed = false;
    form!.reset();
    clearErrors();
    hideAlert();
    syncServiceDetails();
    showStep(1);

    if (progress) progress.hidden = false;
    if (body) body.hidden = false;
    if (actions) actions.hidden = false;
    if (successPanel) successPanel.hidden = true;
    if (successReference) successReference.textContent = '—';
  }

  function resolveServerField(name: string): string {
    const service = getService();

    if (name === 'arrivalDate') {
      return service === 'camping' ? 'campingArrival' : 'accommodationArrival';
    }
    if (name === 'departureDate') {
      return service === 'camping' ? 'campingDeparture' : 'accommodationDeparture';
    }
    if (name === 'guests') {
      return service === 'camping' ? 'campingGuests' : 'accommodationGuests';
    }
    if (name === 'experience' && service === 'adventure') {
      return 'adventureExperience';
    }
    return name;
  }

  function messageForCode(code: string): string {
    const map: Record<string, string> = {
      required: message('msgRequired'),
      invalid_email: message('msgEmail'),
      invalid_phone: message('msgPhone'),
      invalid_date: message('msgDate'),
      departure_after_arrival: message('msgDeparture'),
      guests_min: message('msgGuests'),
      participants_min: message('msgParticipants'),
      privacy_required: message('msgPrivacy'),
      invalid_service: message('msgService'),
      invalid_option: message('msgOption'),
      too_long: message('msgTooLong'),
    };
    return map[code] ?? message('msgValidation');
  }

  function stepForField(name: string): number {
    if (name === 'service') return 1;
    if (name === 'privacy') return 4;
    if (['fullName', 'email', 'phone', 'country', 'comments'].includes(name)) return 3;
    return 2;
  }

  function applyServerErrors(fields: Record<string, string>) {
    clearErrors();
    let firstStep = 0;

    Object.entries(fields).forEach(([name, code]) => {
      const resolved = resolveServerField(name);
      setFieldError(resolved, messageForCode(code));
      if (firstStep === 0 || stepForField(resolved) < firstStep) {
        firstStep = stepForField(resolved);
      }
    });

    showAlert(dataset.msgErrorTitle ?? '', dataset.msgValidation ?? '');

    if (firstStep > 0) {
      showStep(firstStep, false);
      focusFirstInvalid(firstStep);
    }
  }

  function buildPayload() {
    const service = getService();
    const payload: Record<string, unknown> = {
      service,
      fullName: getValue('fullName'),
      email: getValue('email'),
      phone: getValue('phone'),
      country: getValue('country'),
      comments: getValue('comments'),
      locale: document.documentElement.lang || 'es',
      sourcePage: `${window.location.pathname}${window.location.search}`,
      privacyAccepted: isChecked('privacy'),
      website: getValue('website'),
    };

    if (service === 'accommodation') {
      payload.accommodationType = getCheckedValue('accommodationType');
      payload.arrivalDate = getValue('accommodationArrival');
      payload.departureDate = getValue('accommodationDeparture');
      payload.guests = getValue('accommodationGuests');
    }

    if (service === 'camping') {
      payload.arrivalDate = getValue('campingArrival');
      payload.departureDate = getValue('campingDeparture');
      payload.guests = getValue('campingGuests');
      payload.ownEquipment = isChecked('ownEquipment');
    }

    if (service === 'climbing') {
      payload.visitDate = getValue('visitDate');
      payload.visitors = getValue('visitors');
      payload.plan = getValue('plan');
      payload.experience = getValue('experience');
    }

    if (service === 'adventure') {
      payload.activity = getValue('activity');
      payload.preferredDate = getValue('preferredDate');
      payload.participants = getValue('participants');
      payload.experience = getValue('adventureExperience');
    }

    return payload;
  }

  async function submitForm() {
    if (submitting || completed) return;

    let firstInvalid = 0;
    [1, 2, 3, 4].forEach((step) => {
      if (!validateStep(step, false) && firstInvalid === 0) firstInvalid = step;
    });

    if (firstInvalid > 0) {
      showStep(firstInvalid, false);
      focusFirstInvalid(firstInvalid);
      return;
    }

    submitting = true;
    hideAlert();
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = submittingLabel;
      submitBtn.setAttribute('aria-busy', 'true');
    }

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(buildPayload()),
      });

      let result: ApiSuccess | ApiFailure | null = null;
      try {
        result = (await response.json()) as ApiSuccess | ApiFailure;
      } catch {
        result = null;
      }

      if (response.ok && result?.success) {
        showSuccess(result.data.reference);
        return;
      }

      if (response.status === 422 && result && !result.success && result.error.fields) {
        applyServerErrors(result.error.fields);
        return;
      }

      if (response.status === 429) {
        showAlert(dataset.msgErrorTitle ?? '', dataset.msgRateLimited ?? '');
        return;
      }

      if (response.status >= 500) {
        showAlert(dataset.msgErrorTitle ?? '', dataset.msgServer ?? '');
        return;
      }

      if (result && !result.success) {
        showAlert(dataset.msgErrorTitle ?? '', result.error.message);
        return;
      }

      showAlert(dataset.msgErrorTitle ?? '', dataset.msgNetwork ?? '');
    } catch {
      showAlert(dataset.msgErrorTitle ?? '', dataset.msgNetwork ?? '');
    } finally {
      submitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = submitLabel;
        submitBtn.removeAttribute('aria-busy');
      }
    }
  }

  /* Eventos -------------------------------------------------------------- */
  form.querySelectorAll<HTMLInputElement>('[data-service-radio]').forEach((radio) => {
    radio.addEventListener('change', () => {
      clearStepErrors(1);
      clearStepErrors(2);
      syncServiceDetails();
    });
  });

  form.addEventListener('input', (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) {
      if (target.name) clearFieldError(target.name);
    }
  });

  form.addEventListener('change', (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) {
      if (target.name) clearFieldError(target.name);
      if (currentStep === 4) updateSummary();
    }
  });

  nextBtn?.addEventListener('click', () => {
    if (validateStep(currentStep)) showStep(currentStep + 1);
  });

  backBtn?.addEventListener('click', () => {
    if (currentStep > 1) showStep(currentStep - 1);
  });

  newRequestBtn?.addEventListener('click', resetForm);

  form.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const target = event.target;
    if (target instanceof HTMLTextAreaElement) return;
    if (currentStep < 4) {
      event.preventDefault();
      if (validateStep(currentStep)) showStep(currentStep + 1);
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (currentStep !== 4) {
      showStep(4);
      return;
    }
    void submitForm();
  });

  /* Preselección desde la URL ------------------------------------------- */
  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get('service');
  const accommodationType = params.get('accommodationType');
  const plan = params.get('plan');
  const activity = params.get('activity');

  const validServices = ['accommodation', 'camping', 'climbing', 'adventure'];
  let preselectedService = validServices.includes(serviceParam ?? '') ? serviceParam : null;

  if (!preselectedService) {
    if (accommodationType) preselectedService = 'accommodation';
    else if (plan) preselectedService = 'climbing';
    else if (activity) preselectedService = 'adventure';
  }

  if (preselectedService) {
    const radio = controls('service').find(
      (item) => item instanceof HTMLInputElement && item.value === preselectedService,
    ) as HTMLInputElement | undefined;
    if (radio) radio.checked = true;
  }

  syncServiceDetails();

  if (preselectedService === 'accommodation' && (accommodationType === 'private' || accommodationType === 'shared')) {
    const radio = controls('accommodationType').find(
      (item) => item instanceof HTMLInputElement && item.value === accommodationType,
    ) as HTMLInputElement | undefined;
    if (radio) radio.checked = true;
  }

  if (preselectedService === 'climbing' && plan) {
    const select = controls('plan')[0];
    if (select instanceof HTMLSelectElement) {
      select.value = plan;
      if (select.value !== plan) select.value = '';
    }
  }

  if (preselectedService === 'adventure' && activity) {
    const select = controls('activity')[0];
    if (select instanceof HTMLSelectElement) {
      select.value = activity;
      if (select.value !== activity) select.value = '';
    }
  }

  const today = new Date();
  const todayIso = new Date(today.getTime() - today.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);
  form.querySelectorAll<HTMLInputElement>('input[type="date"]').forEach((input) => {
    input.min = todayIso;
  });

  /* Mostrar siempre con los datos preseleccionados y sin errores. */
  clearErrors();
  hideAlert();
  showStep(1, false);
}
