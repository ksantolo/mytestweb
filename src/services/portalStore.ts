import {
  CATATUMBO_INFO,
  DEFAULT_PRESETS,
  DEFAULT_VISUAL_MENU_SLOTS,
  INITIAL_CLIENTS,
  INITIAL_DAILY_MENU,
  INITIAL_ORDERS,
  INITIAL_TRANSACTIONS,
  getBogotaDateISO,
} from '../data/catatumboCatalog';
import type {
  ClientPlan,
  DailyMenu,
  ExpenseRecord,
  MenuPresets,
  OrderReservation,
  OrderStatus,
  PortalSettings,
  PortalState,
  TicketTransaction,
  VisualMenuSlot,
} from '../types/catatumbo';

const STORAGE_KEY = 'catatumbo_portal_state_v1';

const PREVIOUS_UNUSED_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxl7TvQA29Wm8WGLHtaiKHKPVoCu6SFGOKRtY09BkYTPiNZ7LAq2zSFMlr-kVDvNIP8/exec';

export const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwCPZ_sdTkW6wQ5UWW5t7Wmpe8C7OVSlORzRdFE8rkbkrUF96182s9C3Eg_BgRIJcvY/exec';

export function loadLocalState(): PortalState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PortalState>;
      const cachedUrl = parsed.settings?.appsScriptUrl?.trim() || '';
      const resolvedUrl =
        !cachedUrl || cachedUrl === PREVIOUS_UNUSED_APPS_SCRIPT_URL
          ? DEFAULT_APPS_SCRIPT_URL
          : cachedUrl;
      return {
        clients: parsed.clients ?? INITIAL_CLIENTS,
        transactions: parsed.transactions ?? INITIAL_TRANSACTIONS,
        dailyMenu: parsed.dailyMenu ?? INITIAL_DAILY_MENU,
        presets: parsed.presets ?? DEFAULT_PRESETS,
        orders: parsed.orders ?? INITIAL_ORDERS,
        expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
        settings: {
          appsScriptUrl: resolvedUrl,
          adminPin: parsed.settings?.adminPin ?? '1990',
          storeOpen: parsed.settings?.storeOpen ?? true,
          bbvaKey: parsed.settings?.bbvaKey ?? CATATUMBO_INFO.bbvaHandle,
          nequiNumber: parsed.settings?.nequiNumber ?? CATATUMBO_INFO.nequiNumber,
          showBbvaToClient: parsed.settings?.showBbvaToClient ?? true,
          showNequiToClient: parsed.settings?.showNequiToClient ?? true,
          visualMenuSlots:
            Array.isArray(parsed.settings?.visualMenuSlots) &&
            parsed.settings.visualMenuSlots.length > 0
              ? parsed.settings.visualMenuSlots
              : DEFAULT_VISUAL_MENU_SLOTS,
          hideDefaultMenuCards: parsed.settings?.hideDefaultMenuCards ?? false,
          lastSyncAt: parsed.settings?.lastSyncAt,
        },
      };
    }
  } catch {
    // Fallback to clean initial state
  }

  return {
    clients: INITIAL_CLIENTS,
    transactions: INITIAL_TRANSACTIONS,
    dailyMenu: INITIAL_DAILY_MENU,
    presets: DEFAULT_PRESETS,
    orders: INITIAL_ORDERS,
    expenses: [],
    settings: {
      appsScriptUrl: DEFAULT_APPS_SCRIPT_URL,
      adminPin: '1990',
      storeOpen: true,
      bbvaKey: CATATUMBO_INFO.bbvaHandle,
      nequiNumber: CATATUMBO_INFO.nequiNumber,
      showBbvaToClient: true,
      showNequiToClient: true,
      visualMenuSlots: DEFAULT_VISUAL_MENU_SLOTS,
      hideDefaultMenuCards: false,
    },
  };
}

export function saveLocalState(state: PortalState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function normalizeQuery(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function findClientsByQuery(clients: ClientPlan[], rawQuery: string): ClientPlan[] {
  const q = normalizeQuery(rawQuery);
  const qDigits = normalizePhone(rawQuery);
  if (!q) return [];

  return clients.filter((client) => {
    const codeMatch = normalizeQuery(client.cardCode).includes(q);
    const nameMatch = normalizeQuery(client.name).includes(q);
    const phoneDigits = normalizePhone(client.phone);
    const phoneMatch = qDigits.length >= 3 && phoneDigits.includes(qDigits);
    return codeMatch || nameMatch || phoneMatch;
  });
}

const LETTER_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function randomLetters(length: number): string {
  const bytes = new Uint8Array(length);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let out = '';
  for (let i = 0; i < length; i++) {
    out += LETTER_ALPHABET[bytes[i] % LETTER_ALPHABET.length];
  }
  return out;
}

function randomFourDigits(): string {
  const bytes = new Uint32Array(1);
  let value: number;
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
    value = bytes[0] % 10000;
  } else {
    value = Math.floor(Math.random() * 10000);
  }
  return String(value).padStart(4, '0');
}

export function generateCardCode(existingClients: ClientPlan[]): string {
  const existingSet = new Set(existingClients.map((c) => c.cardCode.toUpperCase()));
  for (let i = 0; i < 80; i++) {
    const candidate = `CAT-${randomFourDigits()}-${randomLetters(3)}`;
    if (!existingSet.has(candidate)) {
      return candidate;
    }
  }
  return `CAT-${randomFourDigits()}-${randomLetters(3)}`;
}

export function toBogotaDateISO(isoString: string): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Bogota',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date(isoString));
  } catch {
    return String(isoString || '').slice(0, 10);
  }
}

export function isBogotaToday(isoString: string): boolean {
  return toBogotaDateISO(isoString) === getBogotaDateISO();
}

export function generateOrderCode(): string {
  const random = Math.floor(1000 + Math.random() * 8999);
  return `PED-${random}`;
}

export function getBogotaScheduleInfo(): {
  isBusinessDay: boolean;
  isBreakfastWindow: boolean;
  isPastBreakfast: boolean;
  isLunchWindow: boolean;
  isMenuReady: boolean;
  dayLabel: string;
  bogotaTimeLabel: string;
  statusLabel: string;
} {
  const now = new Date();
  const weekdayFormatter = new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota',
    weekday: 'long',
  });
  const hourFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Bogota',
    hour: 'numeric',
    hour12: false,
  });
  const minuteFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Bogota',
    minute: 'numeric',
  });
  const timeFormatter = new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const dayName = weekdayFormatter.format(now);
  const hour24 = Number(hourFormatter.format(now));
  const minute = Number(minuteFormatter.format(now));
  const totalMinutes = hour24 * 60 + minute;

  const isWeekend =
    dayName.toLowerCase().includes('sábado') ||
    dayName.toLowerCase().includes('domingo') ||
    dayName.toLowerCase().includes('sabado');
  const isBusinessDay = !isWeekend;
  const isBreakfastWindow = isBusinessDay && totalMinutes >= 8 * 60 && totalMinutes < 11 * 60;
  const isPastBreakfast = !isBusinessDay || totalMinutes >= 11 * 60;
  const isMenuReady = isBusinessDay && totalMinutes >= 10 * 60;
  const isLunchWindow = isBusinessDay && totalMinutes >= 11 * 60 + 30 && totalMinutes <= 15 * 60;

  let statusLabel = 'Abierto desde las 8:00 a.m. · Almuerzos 11:30 a.m. – 3:00 p.m.';
  if (!isBusinessDay) {
    statusLabel = 'Menú hábil · Próximo servicio lunes desde 8:00 a.m.';
  } else if (isBreakfastWindow && totalMinutes < 10 * 60) {
    statusLabel = 'Desayunos al momento (8:00–11:00 a.m.) · Preparando almuerzos';
  } else if (isBreakfastWindow && totalMinutes >= 10 * 60) {
    statusLabel = 'Desayunos hasta 11:00 a.m. · Menú de almuerzo listo para reservar';
  } else if (isLunchWindow) {
    statusLabel = 'En servicio de almuerzos (11:30 a.m. – 3:00 p.m.)';
  } else if (totalMinutes >= 11 * 60 && totalMinutes < 11 * 60 + 30) {
    statusLabel = 'Desayunos cerrados (11:00 a.m.) · Almuerzos listos a las 11:30 a.m.';
  }

  return {
    isBusinessDay,
    isBreakfastWindow,
    isPastBreakfast,
    isLunchWindow,
    isMenuReady,
    dayLabel: `${dayName.charAt(0).toUpperCase()}${dayName.slice(1)} · ${getBogotaDateISO()}`,
    bogotaTimeLabel: timeFormatter.format(now),
    statusLabel,
  };
}

function parseAppsScriptBody(rawText: string): { ok: boolean; data?: unknown; error?: string } {
  const trimmed = rawText.trim();
  if (trimmed.startsWith('<')) {
    return {
      ok: false,
      error:
        'Apps Script pidió inicio de sesión en lugar de responder JSON. Verifica en Apps Script que implementaste codigo.gs como Aplicación web con "Quién tiene acceso: Cualquier persona".',
    };
  }
  try {
    return { ok: true, data: JSON.parse(trimmed) };
  } catch {
    return { ok: false, error: 'Respuesta inválida de Apps Script.' };
  }
}

export async function callAppsScriptGet(
  appsScriptUrl: string,
  action: string,
  params: Record<string, string> = {},
): Promise<{ ok: boolean; data?: unknown; error?: string }> {
  const url = appsScriptUrl.trim();
  if (!url) {
    return { ok: false, error: 'No hay URL de Apps Script configurada.' };
  }
  try {
    const query = new URLSearchParams({ action, ...params });
    const separator = url.includes('?') ? '&' : '?';
    const response = await fetch(`${url}${separator}${query.toString()}`, {
      method: 'GET',
      redirect: 'follow',
    });
    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}` };
    }
    const text = await response.text();
    return parseAppsScriptBody(text);
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Error de red conectando con Google Sheets',
    };
  }
}

export async function callAppsScriptPost(
  appsScriptUrl: string,
  action: string,
  payload: unknown,
): Promise<{ ok: boolean; data?: unknown; error?: string }> {
  const url = appsScriptUrl.trim();
  if (!url) {
    return { ok: false, error: 'Modo local (sin URL de Google Apps Script)' };
  }
  try {
    // Use text/plain to avoid CORS preflight failures against script.google.com
    const response = await fetch(url, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({ action, payload }),
    });
    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}` };
    }
    const text = await response.text();
    return parseAppsScriptBody(text);
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Error enviando datos a Apps Script',
    };
  }
}

export function createTransaction(
  client: ClientPlan,
  type: TicketTransaction['type'],
  delta: number,
  balanceAfter: number,
  note: string,
  orderId?: string,
): TicketTransaction {
  return {
    id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    cardCode: client.cardCode,
    clientName: client.name,
    type,
    delta,
    balanceAfter,
    note,
    timestamp: new Date().toISOString(),
    orderId,
  };
}

export function mergeRemoteBootstrap(
  current: PortalState,
  remote: Partial<{
    clients: ClientPlan[];
    transactions: TicketTransaction[];
    dailyMenu: DailyMenu;
    presets: MenuPresets;
    orders: OrderReservation[];
    expenses: ExpenseRecord[];
    settings: Partial<PortalSettings> & {
      localAbierto?: string | boolean;
      mostrarBbva?: string | boolean;
      mostrarNequi?: string | boolean;
      visualMenuSlots?: VisualMenuSlot[];
      hideDefaultMenuCards?: string | boolean;
    };
  }>,
): PortalState {
  const remoteStoreOpen =
    remote.settings?.storeOpen !== undefined
      ? Boolean(remote.settings.storeOpen)
      : remote.settings?.localAbierto !== undefined
        ? String(remote.settings.localAbierto).toLowerCase() !== 'false'
        : current.settings.storeOpen;

  const remoteShowBbva =
    remote.settings?.showBbvaToClient !== undefined
      ? String(remote.settings.showBbvaToClient).toLowerCase() !== 'false'
      : remote.settings?.mostrarBbva !== undefined
        ? String(remote.settings.mostrarBbva).toLowerCase() !== 'false'
        : current.settings.showBbvaToClient;

  const remoteShowNequi =
    remote.settings?.showNequiToClient !== undefined
      ? String(remote.settings.showNequiToClient).toLowerCase() !== 'false'
      : remote.settings?.mostrarNequi !== undefined
        ? String(remote.settings.mostrarNequi).toLowerCase() !== 'false'
        : current.settings.showNequiToClient;

  const remoteVisualSlots =
    Array.isArray(remote.settings?.visualMenuSlots) && remote.settings.visualMenuSlots.length > 0
      ? remote.settings.visualMenuSlots
      : current.settings.visualMenuSlots;

  const remoteHideDefaults =
    remote.settings?.hideDefaultMenuCards !== undefined
      ? String(remote.settings.hideDefaultMenuCards).toLowerCase() === 'true'
      : current.settings.hideDefaultMenuCards;

  return {
    // Respect empty arrays when connected to an empty Sheet so Admin edits drive real Sheet state
    clients: Array.isArray(remote.clients) ? remote.clients : current.clients,
    transactions: Array.isArray(remote.transactions) ? remote.transactions : current.transactions,
    dailyMenu: remote.dailyMenu?.bases ? remote.dailyMenu : current.dailyMenu,
    presets: remote.presets?.proteins ? remote.presets : current.presets,
    orders: Array.isArray(remote.orders) ? remote.orders : current.orders,
    expenses: Array.isArray(remote.expenses) ? remote.expenses : current.expenses,
    settings: {
      appsScriptUrl: current.settings.appsScriptUrl,
      adminPin:
        typeof remote.settings?.adminPin === 'string' && remote.settings.adminPin
          ? remote.settings.adminPin
          : current.settings.adminPin,
      storeOpen: remoteStoreOpen,
      bbvaKey:
        typeof remote.settings?.bbvaKey === 'string' && remote.settings.bbvaKey
          ? remote.settings.bbvaKey
          : current.settings.bbvaKey,
      nequiNumber:
        typeof remote.settings?.nequiNumber === 'string' && remote.settings.nequiNumber
          ? remote.settings.nequiNumber
          : current.settings.nequiNumber,
      showBbvaToClient: remoteShowBbva,
      showNequiToClient: remoteShowNequi,
      visualMenuSlots: remoteVisualSlots,
      hideDefaultMenuCards: remoteHideDefaults,
      lastSyncAt: new Date().toISOString(),
    },
  };
}

export async function compressHdMenuImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        const maxWidth = 1440;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetW = Math.round(img.width * scale);
        const targetH = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const webp = canvas.toDataURL('image/webp', 0.88);
        if (webp.startsWith('data:image/webp') && webp.length < dataUrl.length) {
          resolve(webp);
          return;
        }
        const jpeg = canvas.toDataURL('image/jpeg', 0.88);
        resolve(jpeg.length < dataUrl.length ? jpeg : dataUrl);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pendiente: 'Pendiente',
  preparando: 'En preparación',
  en_camino: 'En camino',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
};
