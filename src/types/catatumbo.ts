export type PlanStatus = 'activo' | 'agotado' | 'pausado';

export interface ClientPlan {
  id: string;
  cardCode: string;
  name: string;
  phone: string;
  totalLunches: number;
  remainingLunches: number;
  bonusProteinAvailable: boolean;
  status: PlanStatus;
  createdAt: string;
  updatedAt: string;
  address?: string;
  notes?: string;
}

export type TransactionType =
  | 'compra_plan'
  | 'consumo'
  | 'renovacion'
  | 'proteina_extra'
  | 'ajuste';

export interface TicketTransaction {
  id: string;
  cardCode: string;
  clientName: string;
  type: TransactionType;
  delta: number;
  balanceAfter: number;
  note: string;
  timestamp: string;
  orderId?: string;
}

export type CapsuleColorKey = 'blanco' | 'naranja' | 'vinotinto' | 'negro';

export interface MenuPresetOption {
  id: string;
  label: string;
  colorKey: CapsuleColorKey;
}

export interface MenuPresets {
  soups: MenuPresetOption[];
  bases: MenuPresetOption[];
  proteins: MenuPresetOption[];
  sides: MenuPresetOption[];
  salads: MenuPresetOption[];
  juices: MenuPresetOption[];
}

export interface DailyMenu {
  dateISO: string;
  publishedAt: string;
  preparedTime: string;
  soupOrCream: string[];
  bases: string[];
  proteins: string[];
  sides: string[];
  salads: string[];
  juices: string[];
  notes: string;
}

export type MenuCategory = 'bowls' | 'desayunos' | 'favoritos' | 'extras' | 'bebidas';

export interface RegularMenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  price: number;
  featured?: boolean;
  subtitle?: string;
  afterElevenPolicy?: 'cutoff' | 'approval';
}

export interface BowlSelection {
  variant: 'tradicional' | 'premium';
  usingPlan: boolean;
  base: string;
  proteins: string[];
  sides: string[];
  saladToppings: string[];
  soupOrCream: string;
  juice: string;
  useBonusProtein: boolean;
  manualExtraProtein?: boolean;
  extraProteinName?: string;
}

export interface CartItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  isCoveredByPlan?: boolean;
  requiresApproval?: boolean;
  details?: string;
  bowlSelection?: BowlSelection;
}

export type PaymentMethod =
  | 'plan_tiquetera'
  | 'solicitud_domicilio'
  | 'nequi_daviplata'
  | 'bbva_transferencia'
  | 'pago_previo_caja'
  | 'efectivo';

export type OrderStatus =
  | 'pendiente'
  | 'preparando'
  | 'en_camino'
  | 'entregado'
  | 'cancelado';

export interface OrderReservation {
  id: string;
  orderCode: string;
  createdAt: string;
  deliveryTime: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryNeighborhood: string;
  items: CartItem[];
  totalCOP: number;
  paymentMethod: PaymentMethod;
  paymentReference?: string;
  planCardCode?: string;
  planDeducted?: boolean;
  notes?: string;
  status: OrderStatus;
}

export type ExpenseCategory = 'gasto_diario' | 'inventario' | 'salario' | 'factura';

export type ExpenseStatus = 'pendiente' | 'pagado';

export interface ExpenseRecord {
  id: string;
  dateISO: string;
  category: ExpenseCategory;
  description: string;
  amountCOP: number;
  dueDate?: string;
  status: ExpenseStatus;
  notes?: string;
  createdAt: string;
}

export interface VisualMenuSlot {
  id: string;
  title: string;
  imageUrl: string;
  enabled: boolean;
}

export interface PortalSettings {
  appsScriptUrl: string;
  adminPin: string;
  storeOpen: boolean;
  bbvaKey: string;
  nequiNumber: string;
  showBbvaToClient: boolean;
  showNequiToClient: boolean;
  visualMenuSlots: VisualMenuSlot[];
  hideDefaultMenuCards: boolean;
  lastSyncAt?: string;
}

export interface PortalState {
  clients: ClientPlan[];
  transactions: TicketTransaction[];
  dailyMenu: DailyMenu;
  presets: MenuPresets;
  orders: OrderReservation[];
  expenses: ExpenseRecord[];
  settings: PortalSettings;
}
