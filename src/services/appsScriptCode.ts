import {
  CATATUMBO_INFO,
  DEFAULT_PRESETS,
  DEFAULT_VISUAL_MENU_SLOTS,
  INITIAL_DAILY_MENU,
  REGULAR_MENU,
} from '../data/catatumboCatalog';
import type { VisualMenuSlot } from '../types/catatumbo';

export const CODIGO_GS_SOURCE = `/**
 * ============================================================================
 * CATATUMBO — BACKEND GOOGLE APPS SCRIPT (codigo.gs)
 * ============================================================================
 * Dirección: Cra. 9a #61-27, Bogotá | Teléfono: 314 764 3790
 * Dominio destino: catatumbo.app (GitHub Pages / Vercel)
 *
 * INSTRUCCIONES DE INSTALACIÓN:
 * 1. Crea una Hoja de Cálculo vacía en Google Sheets (ej. "Catatumbo_Portal_DB").
 * 2. Ve a Extensiones -> Apps Script.
 * 3. Borra el contenido actual y pega todo este código en codigo.gs.
 * 4. Guarda y ejecuta la función "initDatabase" una vez para crear las pestañas.
 * 5. Haz clic en "Implementar" -> "Nueva implementación" -> "Aplicación web".
 *    - Ejecutar como: "Yo"
 *    - Quién tiene acceso: "Cualquier persona"
 * 6. Copia la URL terminada en /exec y pégala en el Panel Admin del portal.
 */

var SHEET_NAMES = {
  CLIENTS: 'Clientes_Planes',
  MOVEMENTS: 'Movimientos_Tiquetera',
  DAILY_MENU: 'Menu_Diario',
  ORDERS: 'Pedidos_Domicilio',
  EXPENSES: 'Gastos_Facturas',
  CONFIG: 'Configuracion',
};

function getSpreadsheet_() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function ensureSheet_(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function initDatabase() {
  var ss = getSpreadsheet_();

  ensureSheet_(ss, SHEET_NAMES.CLIENTS, [
    'ID',
    'CodigoTarjeta',
    'Nombre',
    'Telefono',
    'TotalAlmuerzos',
    'SaldoDisponible',
    'ProteinaExtraDisponible',
    'Estado',
    'FechaCreacion',
    'UltimaActualizacion',
    'Notas',
    'Direccion',
  ]);

  ensureSheet_(ss, SHEET_NAMES.MOVEMENTS, [
    'ID',
    'FechaHora',
    'CodigoTarjeta',
    'NombreCliente',
    'Tipo',
    'Delta',
    'SaldoPosterior',
    'Nota',
    'PedidoID',
  ]);

  ensureSheet_(ss, SHEET_NAMES.DAILY_MENU, [
    'FechaISO',
    'PublicadoEn',
    'HoraPreparacion',
    'SopaCremaJSON',
    'BasesJSON',
    'ProteinasJSON',
    'AcompanamientosJSON',
    'EnsaladasJSON',
    'JugosJSON',
    'Notas',
    'PresetsJSON',
  ]);

  ensureSheet_(ss, SHEET_NAMES.ORDERS, [
    'ID',
    'CodigoPedido',
    'FechaHora',
    'HoraEntrega',
    'Nombre',
    'Telefono',
    'Direccion',
    'Barrio',
    'DetalleJSON',
    'TotalCOP',
    'MetodoPago',
    'CodigoPlan',
    'PlanDescontado',
    'Estado',
    'Notas',
  ]);

  ensureSheet_(ss, SHEET_NAMES.EXPENSES, [
    'ID',
    'FechaISO',
    'Categoria',
    'Descripcion',
    'MontoCOP',
    'FechaLimite',
    'Estado',
    'Notas',
    'FechaRegistro',
  ]);

  var cfgSheet = ensureSheet_(ss, SHEET_NAMES.CONFIG, ['Clave', 'Valor']);
  if (cfgSheet.getLastRow() <= 1) {
    cfgSheet.appendRow(['adminPin', '1990']);
    cfgSheet.appendRow(['localAbierto', 'true']);
    cfgSheet.appendRow(['bbvaKey', '@bbva3147643790']);
    cfgSheet.appendRow(['nequiNumber', '314 764 3790']);
    cfgSheet.appendRow(['mostrarBbva', 'true']);
    cfgSheet.appendRow(['mostrarNequi', 'true']);
    cfgSheet.appendRow(['restaurante', 'Catatumbo']);
    cfgSheet.appendRow(['direccion', 'Cra. 9a #61-27, Bogotá']);
    cfgSheet.appendRow(['telefono', '314 764 3790']);
  }

  return { ok: true, message: 'Base de datos Catatumbo inicializada.' };
}

function doGet(e) {
  try {
    initDatabase();
    var action = (e && e.parameter && e.parameter.action) || 'bootstrap';

    if (action === 'ping') {
      return jsonResponse_({
        ok: true,
        service: 'Catatumbo Google Sheets Backend',
        timestamp: new Date().toISOString(),
      });
    }

    if (action === 'lookupPlan') {
      var q = String((e.parameter && e.parameter.query) || '').trim();
      var clients = readClients_();
      var matches = filterClients_(clients, q);
      var txs = readTransactions_();
      return jsonResponse_({
        ok: true,
        clients: matches,
        transactions: txs.filter(function (t) {
          return matches.some(function (m) {
            return m.cardCode === t.cardCode;
          });
        }),
      });
    }

    return jsonResponse_(buildBootstrapPayload_());
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || String(err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);
    initDatabase();

    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var body = JSON.parse(raw);
    var action = body.action || '';
    var payload = body.payload || {};

    if (action === 'registerClient') {
      return jsonResponse_(handleRegisterClient_(payload));
    }
    if (action === 'redeemLunch') {
      return jsonResponse_(handleRedeemLunch_(payload));
    }
    if (action === 'renewPlan') {
      return jsonResponse_(handleRenewPlan_(payload));
    }
    if (action === 'toggleBonusProtein') {
      return jsonResponse_(handleToggleBonusProtein_(payload));
    }
    if (action === 'saveDailyMenu') {
      return jsonResponse_(handleSaveDailyMenu_(payload));
    }
    if (action === 'createOrder') {
      return jsonResponse_(handleCreateOrder_(payload));
    }
    if (action === 'updateOrderStatus') {
      return jsonResponse_(handleUpdateOrderStatus_(payload));
    }
    if (action === 'deductOrderFromPlan') {
      return jsonResponse_(handleDeductOrderFromPlan_(payload));
    }
    if (action === 'saveExpense') {
      return jsonResponse_(handleSaveExpense_(payload));
    }
    if (action === 'toggleExpenseStatus') {
      return jsonResponse_(handleToggleExpenseStatus_(payload));
    }
    if (action === 'deleteExpense') {
      return jsonResponse_(handleDeleteExpense_(payload));
    }
    if (action === 'updateConfig') {
      return jsonResponse_(handleUpdateConfig_(payload));
    }

    return jsonResponse_({ ok: false, error: 'Acción no reconocida: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || String(err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignore) {}
  }
}

function buildBootstrapPayload_() {
  var clients = readClients_();
  var transactions = readTransactions_();
  var menuData = readLatestMenu_();
  var orders = readOrders_();
  var expenses = readExpenses_();
  var settings = readConfig_();

  return {
    ok: true,
    clients: clients,
    transactions: transactions.slice(0, 120),
    dailyMenu: menuData.dailyMenu,
    presets: menuData.presets,
    orders: orders.slice(0, 120),
    expenses: expenses.slice(0, 200),
    settings: settings,
  };
}

function readClients_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (!r[1]) continue;
    list.push({
      id: String(r[0]),
      cardCode: String(r[1]).toUpperCase(),
      name: String(r[2]),
      phone: String(r[3]),
      totalLunches: Number(r[4]) || 10,
      remainingLunches: Number(r[5]) || 0,
      bonusProteinAvailable: r[6] === true || String(r[6]).toUpperCase() === 'TRUE' || String(r[6]) === 'SI',
      status: String(r[7] || 'activo'),
      createdAt: String(r[8]),
      updatedAt: String(r[9]),
      notes: String(r[10] || ''),
      address: String(r[11] || ''),
    });
  }
  return list;
}

function readTransactions_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.MOVEMENTS);
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (!r[0]) continue;
    list.push({
      id: String(r[0]),
      timestamp: String(r[1]),
      cardCode: String(r[2]),
      clientName: String(r[3]),
      type: String(r[4]),
      delta: Number(r[5]) || 0,
      balanceAfter: Number(r[6]) || 0,
      note: String(r[7] || ''),
      orderId: String(r[8] || ''),
    });
  }
  return list;
}

function readLatestMenu_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.DAILY_MENU);
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) {
    return { dailyMenu: null, presets: null };
  }
  var r = sheet.getRange(lastRow, 1, 1, 11).getValues()[0];
  return {
    dailyMenu: {
      dateISO: String(r[0]),
      publishedAt: String(r[1]),
      preparedTime: String(r[2] || '09:00'),
      soupOrCream: safeParseJSON_(r[3], []),
      bases: safeParseJSON_(r[4], []),
      proteins: safeParseJSON_(r[5], []),
      sides: safeParseJSON_(r[6], []),
      salads: safeParseJSON_(r[7], []),
      juices: safeParseJSON_(r[8], []),
      notes: String(r[9] || ''),
    },
    presets: safeParseJSON_(r[10], null),
  };
}

function readOrders_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (!r[0]) continue;
    list.push({
      id: String(r[0]),
      orderCode: String(r[1]),
      createdAt: String(r[2]),
      deliveryTime: String(r[3]),
      customerName: String(r[4]),
      customerPhone: String(r[5]),
      deliveryAddress: String(r[6]),
      deliveryNeighborhood: String(r[7]),
      items: safeParseJSON_(r[8], []),
      totalCOP: Number(r[9]) || 0,
      paymentMethod: String(r[10] || 'efectivo'),
      planCardCode: String(r[11] || ''),
      planDeducted: r[12] === true || String(r[12]).toUpperCase() === 'TRUE' || String(r[12]) === 'SI',
      status: String(r[13] || 'pendiente'),
      notes: String(r[14] || ''),
    });
  }
  return list;
}

function readExpenses_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  if (!sheet) return [];
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (!r[0]) continue;
    list.push({
      id: String(r[0]),
      dateISO: String(r[1]),
      category: String(r[2] || 'gasto_diario'),
      description: String(r[3] || ''),
      amountCOP: Number(r[4]) || 0,
      dueDate: String(r[5] || '') || undefined,
      status: String(r[6] || 'pagado'),
      notes: String(r[7] || '') || undefined,
      createdAt: String(r[8] || ''),
    });
  }
  return list;
}

function readConfig_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CONFIG);
  var rows = sheet.getDataRange().getValues();
  var cfg = {};
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][0]) {
      cfg[String(rows[i][0])] = String(rows[i][1] || '');
    }
  }
  cfg.storeOpen = cfg.localAbierto !== 'false';
  cfg.bbvaKey = cfg.bbvaKey || '@bbva3147643790';
  cfg.nequiNumber = cfg.nequiNumber || '314 764 3790';
  cfg.showBbvaToClient = cfg.mostrarBbva !== 'false';
  cfg.showNequiToClient = cfg.mostrarNequi !== 'false';
  cfg.hideDefaultMenuCards = cfg.visualMenuHideDefaults === 'true';
  var chunkCount = Number(cfg.visualMenuChunks || 0);
  if (chunkCount > 0) {
    var joined = '';
    for (var c = 0; c < chunkCount; c++) {
      joined += cfg['visualMenu_' + c] || '';
    }
    var parsedSlots = safeParseJSON_(joined, null);
    if (parsedSlots) cfg.visualMenuSlots = parsedSlots;
  }
  return cfg;
}

function generateRandomCardCode_(existingRows) {
  var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var used = {};
  for (var r = 1; r < existingRows.length; r++) {
    if (existingRows[r][1]) {
      used[String(existingRows[r][1]).toUpperCase()] = true;
    }
  }
  for (var attempt = 0; attempt < 80; attempt++) {
    var digits = ('0000' + Math.floor(Math.random() * 10000)).slice(-4);
    var suffix = '';
    for (var k = 0; k < 3; k++) {
      suffix += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    var code = 'CAT-' + digits + '-' + suffix;
    if (!used[code]) return code;
  }
  return 'CAT-' + String(Date.now()).slice(-4) + '-CAT';
}

function handleRegisterClient_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();
  var now = new Date().toISOString();
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  if (!cardCode) {
    cardCode = generateRandomCardCode_(rows);
  }
  var total = Number(payload.totalLunches) || 10;
  var remaining = payload.remainingLunches !== undefined ? Number(payload.remainingLunches) : total;
  var id = payload.id || 'cli-' + Date.now();
  var bonus = payload.bonusProteinAvailable !== false;

  sheet.appendRow([
    id,
    cardCode,
    String(payload.name || '').trim(),
    String(payload.phone || '').trim(),
    total,
    remaining,
    bonus,
    remaining > 0 ? 'activo' : 'agotado',
    now,
    now,
    String(payload.notes || ''),
    String(payload.address || '').trim(),
  ]);

  appendMovement_(cardCode, String(payload.name || ''), 'compra_plan', remaining, remaining, 'Activación Plan 10 Almuerzos ($179.900)', '');
  return buildBootstrapPayload_();
}

function handleRedeemLunch_(payload) {
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var count = Number(payload.count) || 1;
  var useBonus = Boolean(payload.useBonusProtein);
  var movementNote = useBonus ? 'Bowl más proteína extra' : String(payload.note || 'Bowl tradicional');
  var orderId = String(payload.orderId || '');

  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();

  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() === cardCode) {
      var currentSaldo = Number(rows[i][5]) || 0;
      if (currentSaldo < count) {
        return { ok: false, error: 'Saldo insuficiente en la tiquetera ' + cardCode };
      }
      var nextSaldo = currentSaldo - count;
      var now = new Date().toISOString();
      sheet.getRange(i + 1, 6).setValue(nextSaldo);
      if (useBonus) {
        sheet.getRange(i + 1, 7).setValue(false);
      }
      sheet.getRange(i + 1, 8).setValue(nextSaldo > 0 ? 'activo' : 'agotado');
      sheet.getRange(i + 1, 10).setValue(now);

      appendMovement_(
        cardCode,
        String(rows[i][2]),
        'consumo',
        -count,
        nextSaldo,
        movementNote,
        orderId
      );
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'No se encontró la tarjeta ' + cardCode };
}

function handleRenewPlan_(payload) {
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var addCount = Number(payload.addCount) || 10;
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();

  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() === cardCode) {
      var newCardCode = String(payload.newCardCode || '').toUpperCase().trim();
      if (!newCardCode) {
        newCardCode = generateRandomCardCode_(rows);
      }
      var prevSaldo = Math.max(0, Number(rows[i][5]) || 0);
      var nextSaldo = prevSaldo + addCount;
      var now = new Date().toISOString();
      var holderName = String(rows[i][2] || '');
      var holderPhone = String(rows[i][3] || '');
      var holderNotes = String(rows[i][10] || '');
      var holderAddr = String(rows[i][11] || '');

      sheet.getRange(i + 1, 6).setValue(0);
      sheet.getRange(i + 1, 8).setValue('agotado');
      sheet.getRange(i + 1, 10).setValue(now);
      sheet.getRange(i + 1, 11).setValue('Renovada a nueva tarjeta ' + newCardCode);

      sheet.appendRow([
        'cli-' + Date.now(),
        newCardCode,
        holderName,
        holderPhone,
        nextSaldo,
        nextSaldo,
        true,
        'activo',
        now,
        now,
        holderNotes,
        holderAddr,
      ]);

      appendMovement_(newCardCode, holderName, 'renovacion', nextSaldo, nextSaldo, 'Renovación Plan +' + addCount + ' almuerzos ($179.900)', '');
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Tarjeta no encontrada: ' + cardCode };
}

function handleToggleBonusProtein_(payload) {
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() === cardCode) {
      var current = rows[i][6] === true || String(rows[i][6]).toUpperCase() === 'TRUE';
      var nextVal = !current;
      sheet.getRange(i + 1, 7).setValue(nextVal);
      sheet.getRange(i + 1, 10).setValue(new Date().toISOString());
      appendMovement_(
        cardCode,
        String(rows[i][2]),
        'proteina_extra',
        0,
        Number(rows[i][5]) || 0,
        nextVal ? 'Proteína extra habilitada' : 'Bowl más proteína extra',
        ''
      );
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Tarjeta no encontrada' };
}

function handleSaveDailyMenu_(payload) {
  var menu = payload.dailyMenu || {};
  var presets = payload.presets || null;
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.DAILY_MENU);

  sheet.appendRow([
    String(menu.dateISO || Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd')),
    String(menu.publishedAt || Utilities.formatDate(new Date(), 'America/Bogota', 'hh:mm a')),
    String(menu.preparedTime || '09:00'),
    JSON.stringify(menu.soupOrCream || []),
    JSON.stringify(menu.bases || []),
    JSON.stringify(menu.proteins || []),
    JSON.stringify(menu.sides || []),
    JSON.stringify(menu.salads || []),
    JSON.stringify(menu.juices || []),
    String(menu.notes || ''),
    presets ? JSON.stringify(presets) : '',
  ]);
  return buildBootstrapPayload_();
}

function handleCreateOrder_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var id = payload.id || 'ord-' + Date.now();
  var orderCode = payload.orderCode || 'PED-' + Math.floor(1000 + Math.random() * 8999);
  var now = payload.createdAt || new Date().toISOString();

  sheet.appendRow([
    id,
    orderCode,
    now,
    String(payload.deliveryTime || '12:30 p.m.'),
    String(payload.customerName || ''),
    String(payload.customerPhone || ''),
    String(payload.deliveryAddress || ''),
    String(payload.deliveryNeighborhood || ''),
    JSON.stringify(payload.items || []),
    Number(payload.totalCOP) || 0,
    String(payload.paymentMethod || 'efectivo'),
    String(payload.planCardCode || ''),
    Boolean(payload.planDeducted),
    String(payload.status || 'pendiente'),
    String(payload.notes || ''),
  ]);

  return buildBootstrapPayload_();
}

function handleUpdateOrderStatus_(payload) {
  var orderId = String(payload.orderId || '');
  var status = String(payload.status || 'pendiente');
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === orderId || String(rows[i][1]) === orderId) {
      sheet.getRange(i + 1, 14).setValue(status);
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Pedido no encontrado' };
}

function handleDeductOrderFromPlan_(payload) {
  var orderId = String(payload.orderId || '');
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var count = Number(payload.count) || 1;
  var useBonus = Boolean(payload.useBonusProtein);

  var redeemRes = handleRedeemLunch_({
    cardCode: cardCode,
    count: count,
    useBonusProtein: useBonus,
    note: useBonus ? 'Bowl más proteína extra' : 'Bowl tradicional',
    orderId: orderId,
  });
  if (!redeemRes.ok) return redeemRes;

  var orderSheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var rows = orderSheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === orderId || String(rows[i][1]) === orderId) {
      orderSheet.getRange(i + 1, 13).setValue(true);
      break;
    }
  }
  return buildBootstrapPayload_();
}

function upsertConfigKey_(sheet, rows, key, val) {
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === key) {
      sheet.getRange(i + 1, 2).setValue(String(val));
      return;
    }
  }
  sheet.appendRow([key, String(val)]);
}

function handleSaveExpense_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  var id = payload.id || 'exp-' + Date.now();
  var now = payload.createdAt || new Date().toISOString();
  sheet.appendRow([
    id,
    String(payload.dateISO || Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd')),
    String(payload.category || 'gasto_diario'),
    String(payload.description || ''),
    Number(payload.amountCOP) || 0,
    String(payload.dueDate || ''),
    String(payload.status || 'pagado'),
    String(payload.notes || ''),
    now,
  ]);
  return buildBootstrapPayload_();
}

function handleToggleExpenseStatus_(payload) {
  var expenseId = String(payload.expenseId || '');
  var status = String(payload.status || '');
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === expenseId) {
      var next = status || (String(rows[i][6]) === 'pagado' ? 'pendiente' : 'pagado');
      sheet.getRange(i + 1, 7).setValue(next);
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Registro no encontrado' };
}

function handleDeleteExpense_(payload) {
  var expenseId = String(payload.expenseId || '');
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === expenseId) {
      sheet.deleteRow(i + 1);
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Registro no encontrado' };
}

function handleUpdateConfig_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CONFIG);
  var rows = sheet.getDataRange().getValues();
  if (payload.adminPin) {
    upsertConfigKey_(sheet, rows, 'adminPin', String(payload.adminPin));
    rows = sheet.getDataRange().getValues();
  }
  if (payload.storeOpen !== undefined) {
    upsertConfigKey_(sheet, rows, 'localAbierto', payload.storeOpen ? 'true' : 'false');
    rows = sheet.getDataRange().getValues();
  }
  if (payload.bbvaKey !== undefined) {
    upsertConfigKey_(sheet, rows, 'bbvaKey', String(payload.bbvaKey));
    rows = sheet.getDataRange().getValues();
  }
  if (payload.nequiNumber !== undefined) {
    upsertConfigKey_(sheet, rows, 'nequiNumber', String(payload.nequiNumber));
    rows = sheet.getDataRange().getValues();
  }
  if (payload.showBbvaToClient !== undefined) {
    upsertConfigKey_(sheet, rows, 'mostrarBbva', payload.showBbvaToClient ? 'true' : 'false');
    rows = sheet.getDataRange().getValues();
  }
  if (payload.showNequiToClient !== undefined) {
    upsertConfigKey_(sheet, rows, 'mostrarNequi', payload.showNequiToClient ? 'true' : 'false');
    rows = sheet.getDataRange().getValues();
  }
  if (payload.hideDefaultMenuCards !== undefined) {
    upsertConfigKey_(
      sheet,
      rows,
      'visualMenuHideDefaults',
      payload.hideDefaultMenuCards ? 'true' : 'false',
    );
    rows = sheet.getDataRange().getValues();
  }
  if (payload.visualMenuSlots !== undefined) {
    var jsonStr = JSON.stringify(payload.visualMenuSlots || []);
    var chunkSize = 45000;
    var totalChunks = Math.max(1, Math.ceil(jsonStr.length / chunkSize));
    if (totalChunks <= 40) {
      upsertConfigKey_(sheet, rows, 'visualMenuChunks', String(totalChunks));
      rows = sheet.getDataRange().getValues();
      for (var c = 0; c < totalChunks; c++) {
        upsertConfigKey_(
          sheet,
          rows,
          'visualMenu_' + c,
          jsonStr.slice(c * chunkSize, (c + 1) * chunkSize),
        );
        rows = sheet.getDataRange().getValues();
      }
    }
  }
  return buildBootstrapPayload_();
}

function appendMovement_(cardCode, clientName, type, delta, balanceAfter, note, orderId) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.MOVEMENTS);
  sheet.appendRow([
    'tx-' + Date.now() + '-' + Math.floor(Math.random() * 999),
    new Date().toISOString(),
    cardCode,
    clientName,
    type,
    delta,
    balanceAfter,
    note,
    orderId || '',
  ]);
}

function filterClients_(clients, rawQuery) {
  var q = String(rawQuery || '').toLowerCase().trim();
  var digits = q.replace(/\\D/g, '');
  if (!q) return [];
  return clients.filter(function (c) {
    var byCode = c.cardCode.toLowerCase().indexOf(q) !== -1;
    var byName = c.name.toLowerCase().indexOf(q) !== -1;
    var byPhone = digits.length >= 3 && c.phone.replace(/\\D/g, '').indexOf(digits) !== -1;
    return byCode || byName || byPhone;
  });
}

function safeParseJSON_(str, fallback) {
  if (!str) return fallback;
  try {
    return JSON.parse(String(str));
  } catch (e) {
    return fallback;
  }
}`;

export function generateStandaloneHtml(
  appsScriptUrl: string,
  adminPin: string,
  paymentCfg?: {
    bbvaKey?: string;
    nequiNumber?: string;
    showBbvaToClient?: boolean;
    showNequiToClient?: boolean;
    visualMenuSlots?: VisualMenuSlot[];
    hideDefaultMenuCards?: boolean;
  },
): string {
  const safeUrl = (
    appsScriptUrl ||
    'https://script.google.com/macros/s/AKfycbwCPZ_sdTkW6wQ5UWW5t7Wmpe8C7OVSlORzRdFE8rkbkrUF96182s9C3Eg_BgRIJcvY/exec'
  ).replace(/"/g, '&quot;');
  const safePin = (adminPin || '1990').replace(/"/g, '&quot;');
  const safeMaps = CATATUMBO_INFO.mapsUrl.replace(/"/g, '&quot;');
  const safeBbva = (paymentCfg?.bbvaKey || CATATUMBO_INFO.bbvaHandle).replace(/"/g, '&quot;');
  const safeNequi = (paymentCfg?.nequiNumber || CATATUMBO_INFO.nequiNumber).replace(/"/g, '&quot;');
  const initShowBbva = paymentCfg?.showBbvaToClient !== false;
  const initShowNequi = paymentCfg?.showNequiToClient !== false;
  const serializedMenu = JSON.stringify(INITIAL_DAILY_MENU).replace(/</g, '\\u003c');
  const serializedPresets = JSON.stringify(DEFAULT_PRESETS).replace(/</g, '\\u003c');
  const seedPayload = JSON.stringify({
    visualMenuSlots:
      paymentCfg?.visualMenuSlots && paymentCfg.visualMenuSlots.length > 0
        ? paymentCfg.visualMenuSlots
        : DEFAULT_VISUAL_MENU_SLOTS,
    hideDefaultMenuCards: Boolean(paymentCfg?.hideDefaultMenuCards),
  }).replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Catatumbo — Menú Diario, Domicilios y Plan de Almuerzos</title>
  <meta name="description" content="Catatumbo · Cra. 9a #61-27, Bogotá · Tel: 314 764 3790. Bowl Tradicional $19.900 y tiquetera de 10 almuerzos." />
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; background: #FAF7F2; color: #1D1815; }
    h1, h2, .font-display { font-family: 'Fraunces', Georgia, serif; }
    .tabular { font-variant-numeric: tabular-nums; font-family: 'JetBrains Mono', monospace; }
  </style>
</head>
<body>
  <div id="app"></div>
  <script id="cat-seed" type="application/json">${seedPayload}</script>
  <script>
    var CONFIG = {
      APPS_SCRIPT_URL: "${safeUrl}",
      DEFAULT_PIN: "${safePin}",
      WHATSAPP: "573147643790",
      ADDRESS: "Cra. 9a #61-27, Bogotá",
      MAPS_URL: "${safeMaps}",
      PHONE: "314 764 3790",
      BOWL_PRICE: 19900,
      EXTRA_PROTEIN_PRICE: 6000
    };

    var DEFAULT_MENU = ${serializedMenu};
    var DEFAULT_PRESETS = ${serializedPresets};
    var SEED_OBJ = JSON.parse(document.getElementById('cat-seed').textContent || '{}');
    var CAPSULE_STYLES = {
      blanco: { active: '#FFFFFF', activeText: '#181513', idleBg: '#FAF7F2', idleText: '#4B3F37', border: '#D8C9B8' },
      naranja: { active: '#EB6B1D', activeText: '#FFFFFF', idleBg: '#FFF3EA', idleText: '#9A3E08', border: '#F3C8A8' },
      vinotinto: { active: '#64101B', activeText: '#FFFFFF', idleBg: '#FCEEEF', idleText: '#64101B', border: '#E6B8BE' },
      negro: { active: '#181513', activeText: '#FFFFFF', idleBg: '#EFECE8', idleText: '#181513', border: '#C9C1B8' }
    };

    function makeDefaultBowl(m) {
      return {
        base: (m.bases && m.bases[0]) || 'Arroz blanco 🍚',
        protein: (m.proteins && m.proteins[0]) || '',
        manualExtra: false,
        extraProtein: (m.proteins && (m.proteins[1] || m.proteins[0])) || '',
        sides: (m.sides || []).slice(0, 2),
        salads: (m.salads || []).slice(0, 2),
        soup: true,
        juice: true
      };
    }

    var loadedMenu = JSON.parse(localStorage.getItem('cat_menu') || JSON.stringify(DEFAULT_MENU));
    var loadedVisual = null;
    try { loadedVisual = JSON.parse(localStorage.getItem('cat_visual_slots') || 'null'); } catch(e) {}
    var loadedHideDef = localStorage.getItem('cat_visual_hide');

    var state = {
      tab: 'menu',
      storeOpen: true,
      bbvaKey: "${safeBbva}",
      nequiNumber: "${safeNequi}",
      showBbvaToClient: ${initShowBbva ? 'true' : 'false'},
      showNequiToClient: ${initShowNequi ? 'true' : 'false'},
      visualMenuSlots: Array.isArray(loadedVisual) && loadedVisual.length ? loadedVisual : (SEED_OBJ.visualMenuSlots || []),
      hideDefaultMenuCards: loadedHideDef !== null ? loadedHideDef === 'true' : Boolean(SEED_OBJ.hideDefaultMenuCards),
      clients: [],
      transactions: [],
      orders: [],
      expenses: [],
      dailyMenu: loadedMenu,
      presets: JSON.parse(localStorage.getItem('cat_presets') || JSON.stringify(DEFAULT_PRESETS)),
      orderMode: 'solicitud_domicilio',
      orderBowls: [makeDefaultBowl(loadedMenu)],
      orderForm: { name: '', phone: '', addr: '', time: '12:30 p.m.', planCode: '', notes: '' },
      planQuery: '',
      queueQuery: '',
      foundClients: [],
      adminUnlocked: false,
      adminSubTab: 'menu',
      loading: false,
      notice: ''
    };

    function money(n) { return '$' + Number(n || 0).toLocaleString('es-CO'); }
    function esc(s) { return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
    function copyText(val, label) {
      if (navigator.clipboard) navigator.clipboard.writeText(val);
      state.notice = (label || 'Texto') + ' copiado: ' + val;
      render();
    }

    function apiGet(action, params) {
      if (!CONFIG.APPS_SCRIPT_URL) return Promise.resolve({ ok: false });
      var q = new URLSearchParams(Object.assign({ action: action }, params || {}));
      var sep = CONFIG.APPS_SCRIPT_URL.indexOf('?') === -1 ? '?' : '&';
      return fetch(CONFIG.APPS_SCRIPT_URL + sep + q.toString()).then(function(r){ return r.json(); });
    }

    function apiPost(action, payload) {
      if (!CONFIG.APPS_SCRIPT_URL) {
        state.notice = 'Configura tu URL de Apps Script en Administración para guardar en Google Sheets.';
        render();
        return Promise.resolve({ ok: false });
      }
      state.loading = true; render();
      return fetch(CONFIG.APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: action, payload: payload })
      }).then(function(r){ return r.json(); }).then(function(res){
        state.loading = false;
        if (res && res.ok) applyBootstrap(res);
        else state.notice = (res && res.error) || 'Error en Google Sheets';
        render();
        return res;
      }).catch(function(err){
        state.loading = false;
        state.notice = 'Error de conexión: ' + err.message;
        render();
      });
    }

    function applyBootstrap(data) {
      if (Array.isArray(data.clients)) state.clients = data.clients;
      if (Array.isArray(data.transactions)) state.transactions = data.transactions;
      if (Array.isArray(data.orders)) state.orders = data.orders;
      if (Array.isArray(data.expenses)) state.expenses = data.expenses;
      if (data.settings) {
        if (data.settings.storeOpen !== undefined) state.storeOpen = Boolean(data.settings.storeOpen);
        if (data.settings.bbvaKey) state.bbvaKey = data.settings.bbvaKey;
        if (data.settings.nequiNumber) state.nequiNumber = data.settings.nequiNumber;
        if (data.settings.showBbvaToClient !== undefined) state.showBbvaToClient = Boolean(data.settings.showBbvaToClient);
        if (data.settings.showNequiToClient !== undefined) state.showNequiToClient = Boolean(data.settings.showNequiToClient);
        if (Array.isArray(data.settings.visualMenuSlots) && data.settings.visualMenuSlots.length) {
          state.visualMenuSlots = data.settings.visualMenuSlots;
          try { localStorage.setItem('cat_visual_slots', JSON.stringify(state.visualMenuSlots)); } catch(e) {}
        }
        if (data.settings.hideDefaultMenuCards !== undefined) {
          state.hideDefaultMenuCards = Boolean(data.settings.hideDefaultMenuCards);
          localStorage.setItem('cat_visual_hide', String(state.hideDefaultMenuCards));
        }
      }
      if (data.dailyMenu && data.dailyMenu.bases) {
        state.dailyMenu = data.dailyMenu;
        localStorage.setItem('cat_menu', JSON.stringify(data.dailyMenu));
      }
      if (data.presets && data.presets.proteins) {
        state.presets = data.presets;
        localStorage.setItem('cat_presets', JSON.stringify(data.presets));
      }
    }

    function syncAll() {
      if (!CONFIG.APPS_SCRIPT_URL) return;
      state.loading = true; render();
      apiGet('bootstrap').then(function(res){
        state.loading = false;
        if (res && res.ok) applyBootstrap(res);
        render();
      }).catch(function(){ state.loading = false; render(); });
    }

    function bogotaDay(isoStr) {
      try {
        return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(isoStr));
      } catch(e) { return String(isoStr || '').slice(0, 10); }
    }
    function isTodayOrder(o) { return bogotaDay(o.createdAt) === bogotaDay(new Date().toISOString()); }

    function render() {
      var root = document.getElementById('app');
      var m = state.dailyMenu;
      var activeQ = state.orders.filter(function(o){ return isTodayOrder(o) && o.status !== 'entregado' && o.status !== 'cancelado'; }).length;
      var html = '';

      html += '<header class="bg-[#181513] text-white border-b border-white/10 sticky top-0 z-30">'
        + '<div class="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">'
        + '<a href="#" onclick="setTab(state.tab===\\'admin\\'?\\'menu\\':\\'admin\\');return false;" title="Abrir Administración" class="font-display text-xl font-bold tracking-tight whitespace-nowrap">CA<span style="color:#EB6B1D;">⚡</span>ATUMBO</a>'
        + '<nav class="flex items-center gap-6 text-sm font-medium text-stone-300">'
        + navBtn('menu', 'Menú de Hoy')
        + navBtn('carta', 'Menú')
        + navBtn('plan', 'Consultar tu Plan')
        + navBtn('cola', 'Pedidos en Cola (' + activeQ + ')')
        + '</nav>'
        + '<button onclick="setTab(\\'order\\')" class="px-4 py-2 rounded-lg bg-[#EB6B1D] hover:bg-[#d55d14] text-white text-xs font-semibold whitespace-nowrap">Pedir Domicilio</button>'
        + '</div></header>';

      if (state.notice) {
        html += '<div class="max-w-6xl mx-auto px-4 mt-4"><div class="p-3 rounded-lg bg-[#FCEEEF] border border-[#E6B8BE] text-[#64101B] text-sm flex justify-between items-center">'
          + '<span>' + esc(state.notice) + '</span>'
          + '<button onclick="state.notice=\\'\\';render();" class="font-bold px-2">×</button></div></div>';
      }

      html += '<main class="max-w-6xl mx-auto px-4 py-8">';
      if (state.tab === 'menu') html += renderMenuView(m);
      else if (state.tab === 'carta') html += renderCartaView();
      else if (state.tab === 'plan') html += renderPlanView();
      else if (state.tab === 'cola') html += renderQueueView();
      else if (state.tab === 'order') html += renderOrderView();
      else if (state.tab === 'admin') html += renderAdminView();
      html += '</main>';

      html += '<footer class="border-t border-[#E2D5C5] mt-12 py-8 bg-[#F2EAE0] text-sm text-[#5A4D44]">'
        + '<div class="max-w-6xl mx-auto px-4 flex flex-wrap justify-between gap-4">'
        + '<div><strong class="text-[#1D1815]">CA⚡ATUMBO · Arepas, bowls y algo más</strong><br/><a href="' + CONFIG.MAPS_URL + '" target="_blank" rel="noopener noreferrer" class="underline text-[#64101B]">' + CONFIG.ADDRESS + '</a> · Tel/WhatsApp: ' + CONFIG.PHONE + '</div>'
        + '<div class="text-right">' + (state.storeOpen ? 'Local abierto' : 'Local cerrado') + '<br/>Plan 10 Almuerzos: $179.900</div>'
        + '</div></footer>';

      root.innerHTML = html;
    }

    function navBtn(id, label) {
      var active = state.tab === id;
      return '<button onclick="setTab(\\'' + id + '\\')" class="whitespace-nowrap ' + (active ? 'text-[#EB6B1D] underline underline-offset-4' : 'hover:text-white') + '">' + label + '</button>';
    }

    function setTab(t) { state.tab = t; render(); }

    function renderMenuView(m) {
      var h = '<section class="grid lg:grid-cols-12 gap-8 items-start">';
      h += '<div class="lg:col-span-7 space-y-6">'
        + '<div class="text-xs font-medium text-[#64101B] uppercase tracking-wider">' + (state.storeOpen ? 'Local abierto' : 'Local cerrado') + ' · <a href="' + CONFIG.MAPS_URL + '" target="_blank" class="underline">' + CONFIG.ADDRESS + '</a> · ' + esc(m.dateISO) + '</div>'
        + '<div class="bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-4">'
        + '<h1 class="font-display text-2xl font-bold text-[#64101B]">Combinación de Almuerzo · ' + esc(m.dateISO) + '</h1>'
        + groupRow('🍚 Base (escoge 1)', m.bases)
        + groupRow('🍗 Proteína', m.proteins)
        + groupRow('🥘 Acompañamientos', m.sides)
        + groupRow('🥗 Arma tu ensalada con toppings', m.salads)
        + groupRow('🥣 Sopa o Crema del día', m.soupOrCream)
        + groupRow('🥤 Jugo del día', m.juices)
        + '<div class="pt-3 border-t border-[#F2EAE0] flex flex-wrap gap-3 justify-end">'
        + '<button onclick="setTab(\\'order\\')" class="px-5 py-2.5 rounded-lg bg-[#EB6B1D] text-white text-sm font-semibold">Pedir Domicilio</button>'
        + '</div></div></div>';

      h += '<div class="lg:col-span-5 bg-[#181513] text-white rounded-xl p-6 space-y-4">'
        + '<div class="text-xs text-[#EB6B1D] font-semibold uppercase tracking-wider">Plan de 10 Almuerzos · $179.900</div>'
        + '<h2 class="font-display text-2xl font-bold">Ahorra y disfruta cada día ($17.900 c/u)</h2>'
        + '<ul class="text-sm text-stone-300 space-y-2 list-disc pl-5">'
        + '<li>10 almuerzos a tu elección</li>'
        + '<li>Domicilio GRATIS en cada pedido</li>'
        + '<li>1 proteína adicional SIN costo (válido en un almuerzo)</li>'
        + '<li>3 acompañamientos en lugar de 2 en cada almuerzo</li>'
        + '</ul>'
        + '<div class="pt-3 flex flex-wrap gap-3">'
        + '<button onclick="state.orderMode=\\'solicitud_domicilio\\';setTab(\\'order\\')" class="px-4 py-2.5 rounded-lg bg-[#EB6B1D] text-white text-sm font-semibold">Pedir Bowl $19.900</button>'
        + '<button onclick="setTab(\\'plan\\')" class="px-4 py-2.5 rounded-lg border border-white/25 text-white text-sm font-medium">Consultar tu Plan</button>'
        + '</div></div></section>';
      return h;
    }

    function pdfRow(name, price, desc, dark) {
      return '<div class="space-y-0.5"><div class="flex items-baseline gap-2">'
        + '<span class="font-bold text-base shrink-0" style="color:' + (dark ? '#231812' : '#2B1B14') + '">' + esc(name) + '</span>'
        + '<span class="flex-1 border-b-2 border-dotted border-current opacity-30"></span>'
        + '<span class="tabular font-extrabold text-lg shrink-0" style="color:' + (dark ? '#3D1908' : '#64101B') + '">' + esc(price) + '</span></div>'
        + (desc ? '<p class="text-xs leading-snug" style="color:' + (dark ? 'rgba(45,24,12,0.88)' : '#5A4D44') + '">' + esc(desc) + '</p>' : '')
        + '</div>';
    }

    function getVisualSlot(id) {
      for (var i = 0; i < state.visualMenuSlots.length; i++) {
        if (state.visualMenuSlots[i].id === id) return state.visualMenuSlots[i];
      }
      return null;
    }

    function hdImgCard(slot) {
      return '<div class="rounded-2xl overflow-hidden border border-[#E2D5C5] bg-white"><img src="' + esc(slot.imageUrl) + '" alt="' + esc(slot.title) + '" class="w-full h-auto block object-contain" /></div>';
    }

    function renderCartaView() {
      var h = '<section class="max-w-4xl mx-auto space-y-6">';
      var defIds = { 'slot-portada':1, 'slot-desayunos':1, 'slot-favoritos':1, 'slot-bowls':1, 'slot-extras':1, 'slot-cierre':1 };
      var sPortada = getVisualSlot('slot-portada');
      var sDes = getVisualSlot('slot-desayunos');
      var sFav = getVisualSlot('slot-favoritos');
      var sBowl = getVisualSlot('slot-bowls');
      var sExt = getVisualSlot('slot-extras');
      var sCierre = getVisualSlot('slot-cierre');
      var anyHd = state.visualMenuSlots.some(function(s){ return s.enabled !== false && s.imageUrl; });

      if (state.hideDefaultMenuCards && !anyHd) {
        h += '<div class="rounded-2xl border border-dashed border-[#D8C9B8] bg-white p-10 text-center space-y-2"><h2 class="font-display text-2xl font-bold">Espacios listos para tus imágenes HD</h2><p class="text-sm text-[#66584E]">Abre el panel Admin → Menú Visual (HD) para subir tus páginas del menú.</p></div>';
      }

      if (!sPortada || sPortada.enabled !== false) {
        if (sPortada && sPortada.imageUrl) h += hdImgCard(sPortada);
        else if (!state.hideDefaultMenuCards) {
          h += '<div class="rounded-2xl overflow-hidden bg-[#181513] text-white text-center"><div class="px-6 py-9 space-y-3">'
            + '<div class="font-display text-2xl font-bold tracking-wide">CA<span style="color:#EB6B1D;">⚡</span>ATUMBO</div>'
            + '<h1 class="text-5xl font-black text-[#EB6B1D] leading-none">MENÚ</h1>'
            + '<div class="inline-block bg-[#D4B093] text-[#181513] px-5 py-1 text-sm italic font-medium">Arepas, bowls y algo más.</div>'
            + '</div><div class="bg-[#D4B093] text-[#181513] px-4 py-2.5 text-xs font-semibold">@catatumbo.col · +57 302 849 9309 · ' + CONFIG.ADDRESS + '</div></div>';
        }
      }

      var desHtml = '';
      if (!sDes || sDes.enabled !== false) {
        if (sDes && sDes.imageUrl) desHtml = hdImgCard(sDes);
        else if (!state.hideDefaultMenuCards) {
          desHtml = '<div class="rounded-2xl bg-[#EB6B1D] p-6 space-y-4"><h2 class="font-display text-3xl font-bold text-white italic text-center">Desayunos que enamoran</h2>'
            + pdfRow('Arepa rellena (1 sabor)', '$ 9.900', 'Clásica, doradita y rellena con tu sabor favorito.', true)
            + pdfRow('Arepa mixta (2 sabores)', '$ 14.900', 'Perfecta para los indecisos. ¡Dos sabores en una sola mordida!', true)
            + pdfRow('Huevos al gusto con arepitas', '$ 10.900', 'Tradicional y fresco.', true)
            + pdfRow('Arepa de choclo', '$ 9.900', 'Dorada, crujiente, con mucho queso derretido y suero costeño cremoso.', true)
            + '</div>';
        }
      }
      var favHtml = '';
      if (!sFav || sFav.enabled !== false) {
        if (sFav && sFav.imageUrl) favHtml = hdImgCard(sFav);
        else if (!state.hideDefaultMenuCards) {
          favHtml = '<div class="rounded-2xl bg-white border border-[#E2D5C5] p-6 space-y-4"><h2 class="font-display text-3xl font-bold text-[#EB6B1D] italic text-center">Nuestros Favoritos</h2>'
            + pdfRow('Huevos napolitanos', '$ 12.900', 'Huevos suaves en salsa napolitana, con perejil fresco y un toque de oliva. Acompañados de pan crujiente.', false)
            + pdfRow('Huevos poché libaneses', '$ 14.900', 'Huevos poché sobre pan pita con especias, tocineta, pimentón y perejil fresco. Cubiertos con nuestra salsa cremosa especial… ¡una delicia única!', false)
            + pdfRow('Desayuno típico', '$ 16.900', 'Dos arepitas, huevo frito, fríjoles, queso rallado, aguacate y proteína a elección. ¡Un clásico para comenzar el día con energía!', false)
            + '</div>';
        }
      }
      if (desHtml && favHtml && !(sDes && sDes.imageUrl) && !(sFav && sFav.imageUrl)) {
        h += '<div class="grid md:grid-cols-2 gap-6">' + desHtml + favHtml + '</div>';
      } else {
        h += desHtml + favHtml;
      }

      if (!sBowl || sBowl.enabled !== false) {
        if (sBowl && sBowl.imageUrl) h += hdImgCard(sBowl);
        else if (!state.hideDefaultMenuCards) {
          h += '<div class="rounded-2xl bg-gradient-to-b from-[#231B16] via-[#5F3418] to-[#C86419] text-white p-7 space-y-5">'
            + '<div class="flex flex-wrap items-center justify-between gap-4"><div><div class="font-display text-3xl font-bold italic">Bowl Tradicional</div><p class="text-sm text-stone-200 mt-1"><strong>Arma tu bowl a tu gusto:</strong> elige 1 base, 1 proteína, 2 acompañamientos y ensalada. Incluye sopa o crema del día y jugo natural.</p></div><span class="tabular font-extrabold text-2xl bg-[#EB6B1D] px-4 py-1.5 rounded-xl">$ 19.900</span></div>'
            + '<div class="pt-4 border-t border-white/20 flex flex-wrap items-center justify-between gap-4"><div><div class="font-display text-3xl font-bold italic text-[#181513]">Bowl Premium</div><p class="text-sm">La versión más completa, con <strong>dos proteínas</strong> en lugar de una.</p></div><span class="tabular font-extrabold text-2xl bg-[#64101B] px-4 py-1.5 rounded-xl">$ 25.900</span></div>'
            + '</div>';
        }
      }

      if (!sExt || sExt.enabled !== false) {
        if (sExt && sExt.imageUrl) h += hdImgCard(sExt);
        else if (!state.hideDefaultMenuCards) {
          h += '<div class="rounded-2xl bg-[#EED9C4] border border-[#DFC7B0] p-6 grid md:grid-cols-2 gap-8">'
            + '<div class="space-y-3"><h2 class="font-display text-2xl font-bold text-[#EB6B1D]">Extras</h2>'
            + pdfRow('Sopa o Crema', '$ 6.000', '', false)
            + pdfRow('Ensalada al gusto', '$ 5.000', '', false)
            + pdfRow('Acompañamientos', '$ 3.000', '', false)
            + '</div>'
            + '<div class="space-y-2.5"><h2 class="font-display text-2xl font-bold text-[#EB6B1D]">Bebidas</h2>'
            + pdfRow('Batido natural', '$ 6.900', '', false)
            + pdfRow('Milo caliente o frío', '$ 6.000', '', false)
            + pdfRow('Capuccino o americano', '$ 5.000', '', false)
            + pdfRow('Coca-Cola', '$ 3.000', '', false)
            + pdfRow('Ginger', '$ 4.000', '', false)
            + pdfRow('Agua (sin o con gas)', '$ 3.000', '', false)
            + pdfRow('Agua saborizada', '$ 3.000', '', false)
            + pdfRow('Jugo del día', '$ 3.000', '', false)
            + '</div></div>';
        }
      }

      if (!sCierre || sCierre.enabled !== false) {
        if (sCierre && sCierre.imageUrl) h += hdImgCard(sCierre);
        else if (!state.hideDefaultMenuCards) {
          h += '<div class="rounded-2xl bg-[#181513] text-white p-6 text-center space-y-1"><div class="font-display text-lg font-semibold">El balance perfecto, en las combinaciones de sabores.</div><div class="text-xs text-stone-300">@catatumbo.col · +57 302 849 9309 · Domicilios: ' + CONFIG.PHONE + '</div></div>';
        }
      }

      state.visualMenuSlots.forEach(function(s){
        if (!defIds[s.id] && s.enabled !== false && s.imageUrl) h += hdImgCard(s);
      });

      h += '</section>';
      return h;
    }

    function groupRow(title, arr) {
      return '<div class="border-b border-[#F2EAE0] pb-3 last:border-0 last:pb-0"><div class="text-xs font-semibold text-[#66584E] uppercase">' + title + '</div>'
        + '<div class="text-sm text-[#1D1815] mt-1">' + ((arr && arr.length) ? arr.map(esc).join(' · ') : 'No disponible hoy') + '</div></div>';
    }

    function renderPlanView() {
      var h = '<div class="max-w-2xl mx-auto space-y-6">'
        + '<h1 class="font-display text-3xl font-bold">Consulta tu Tiquetera de 10 Almuerzos</h1>'
        + '<form onsubmit="lookupPlan(event)" class="flex gap-3">'
        + '<input id="planSearch" value="' + esc(state.planQuery) + '" placeholder="Nombre, WhatsApp o código CAT-1235-TRE" class="flex-1 px-4 py-3 rounded-lg border border-[#D8C9B8] bg-white text-sm" />'
        + '<button class="px-5 py-3 rounded-lg bg-[#64101B] text-white text-sm font-semibold">Buscar Plan</button></form>';

      if (state.foundClients.length) {
        state.foundClients.forEach(function(c) {
          h += '<div class="bg-[#64101B] text-white rounded-xl p-6 space-y-4">'
            + '<div class="flex justify-between items-start"><div><div class="text-xs text-stone-300">Tarjeta Plan Catatumbo</div><h2 class="font-display text-2xl font-bold">' + esc(c.name) + '</h2><div class="text-xs text-stone-200">' + esc(c.phone) + '</div></div>'
            + '<div class="tabular text-lg font-bold px-3 py-1 rounded bg-white/15">' + esc(c.cardCode) + '</div></div>'
            + '<div class="text-3xl font-bold tabular">' + c.remainingLunches + ' / ' + c.totalLunches + ' <span class="text-sm font-normal">almuerzos disponibles</span></div>'
            + '</div>';
        });
      }
      h += '</div>';
      return h;
    }

    function renderQueueView() {
      var h = '<div class="space-y-4"><div class="flex justify-between items-center"><h1 class="font-display text-3xl font-bold">Pedidos en Cola de Hoy</h1><button onclick="syncAll()" class="px-3 py-2 rounded-lg border border-[#D8C9B8] bg-white text-xs font-semibold">Actualizar</button></div>';
      h += '<input oninput="state.queueQuery=this.value;render();" value="' + esc(state.queueQuery) + '" placeholder="Buscar por orden (#1, PED-) o plan CAT-1235-TRE" class="w-full max-w-md px-3 py-2 rounded-lg border border-[#D8C9B8] bg-white text-sm" />';
      var q = state.queueQuery.toLowerCase();
      var todays = state.orders.filter(isTodayOrder);
      var indexed = todays.map(function(o, idx){ return { o: o, num: todays.length - idx }; });
      var list = indexed.filter(function(entry){
        if (!q) return true;
        return (entry.o.orderCode || '').toLowerCase().indexOf(q) !== -1 || (entry.o.planCardCode || '').toLowerCase().indexOf(q) !== -1 || String(entry.num) === q.replace('#','');
      });
      if (!list.length) {
        h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-6 text-sm text-[#66584E]">No hay pedidos en cola hoy.</div>';
      } else {
        list.forEach(function(entry){
          var o = entry.o;
          h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-4 flex flex-wrap justify-between gap-3 text-sm">'
            + '<div><span class="tabular font-bold bg-[#181513] text-white px-2 py-0.5 rounded mr-2">Orden #' + entry.num + '</span>'
            + '<strong class="tabular text-[#64101B]">' + esc(o.orderCode) + '</strong>'
            + (o.planCardCode ? ' · <span class="tabular font-semibold text-[#64101B]">Plan ' + esc(o.planCardCode) + '</span>' : '')
            + ' · <span class="text-xs text-[#66584E]">Entrega: ' + esc(o.deliveryTime) + ' · ' + (o.paymentMethod === 'plan_tiquetera' ? 'Sin costo (Plan)' : money(o.totalCOP) + ' + envío') + '</span></div>'
            + '<div class="tabular font-semibold uppercase text-xs">' + esc(o.status) + '</div></div>';
        });
      }
      h += '</div>';
      return h;
    }

    function lookupPlan(e) {
      e.preventDefault();
      var q = document.getElementById('planSearch').value.trim();
      state.planQuery = q;
      if (!q) return;
      apiGet('lookupPlan', { query: q }).then(function(res){
        state.foundClients = (res && res.clients) || [];
        render();
      });
    }

    function setOrderQty(qty) {
      var n = Math.max(1, Math.min(30, parseInt(qty, 10) || 1));
      while (state.orderBowls.length < n) state.orderBowls.push(makeDefaultBowl(state.dailyMenu));
      if (state.orderBowls.length > n) state.orderBowls = state.orderBowls.slice(0, n);
      render();
    }

    function repeatPrevBowl(idx) {
      if (idx <= 0) return;
      var src = state.orderBowls[idx - 1];
      state.orderBowls[idx] = {
        base: src.base,
        protein: src.protein,
        manualExtra: src.manualExtra,
        extraProtein: src.extraProtein,
        sides: src.sides.slice(),
        salads: src.salads.slice(),
        soup: src.soup,
        juice: src.juice
      };
      render();
    }

    function toggleBowlSide(idx, val) {
      var maxSides = state.orderMode === 'plan_tiquetera' ? 3 : 2;
      var arr = state.orderBowls[idx].sides;
      var i = arr.indexOf(val);
      if (i !== -1) arr.splice(i, 1);
      else {
        if (arr.length >= maxSides) arr.shift();
        arr.push(val);
      }
      render();
    }

    function toggleBowlSalad(idx, val) {
      var arr = state.orderBowls[idx].salads;
      var i = arr.indexOf(val);
      if (i !== -1) arr.splice(i, 1); else arr.push(val);
      render();
    }

    function bowlUnitPrice(b) {
      if (state.orderMode === 'plan_tiquetera') return b.manualExtra ? CONFIG.EXTRA_PROTEIN_PRICE : 0;
      return b.manualExtra ? (CONFIG.BOWL_PRICE + CONFIG.EXTRA_PROTEIN_PRICE) : CONFIG.BOWL_PRICE;
    }

    function renderOrderView() {
      var m = state.dailyMenu;
      var isPlan = state.orderMode === 'plan_tiquetera';
      var maxSides = isPlan ? 3 : 2;
      var savedAddrs = [];
      state.clients.forEach(function(c){ if (c.address) savedAddrs.push(c.address); });
      state.orders.forEach(function(o){ if (o.deliveryAddress && savedAddrs.indexOf(o.deliveryAddress) === -1) savedAddrs.push(o.deliveryAddress); });

      var totalCOP = state.orderBowls.reduce(function(sum, b){ return sum + bowlUnitPrice(b); }, 0);

      var h = '<div class="max-w-2xl mx-auto space-y-6"><h1 class="font-display text-3xl font-bold">Pedir Domicilio</h1>';
      h += '<div class="grid grid-cols-2 gap-2 p-1 bg-[#F2EAE0] rounded-xl">'
        + '<button type="button" onclick="state.orderMode=\\'plan_tiquetera\\';render();" class="py-2.5 rounded-lg text-xs font-semibold ' + (isPlan ? 'bg-[#64101B] text-white' : 'text-[#181513]') + '">Con Plan (Sin costo)</button>'
        + '<button type="button" onclick="state.orderMode=\\'solicitud_domicilio\\';render();" class="py-2.5 rounded-lg text-xs font-semibold ' + (!isPlan ? 'bg-[#181513] text-white' : 'text-[#181513]') + '">Sin Plan ($19.900 + envío)</button>'
        + '</div>';

      h += '<form onsubmit="submitOrder(event)" class="space-y-5">';

      h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-4">'
        + '<div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F2EAE0]">'
        + '<div><h2 class="font-bold text-base text-[#181513]">Armar Combinación de Almuerzo de Hoy</h2><p class="text-xs text-[#66584E]">Elige la cantidad y arma cada desglose.</p></div>'
        + '<div class="flex items-center gap-2"><span class="text-xs font-semibold">Cantidad:</span>'
        + '<button type="button" onclick="setOrderQty(' + (state.orderBowls.length - 1) + ')" class="px-2.5 py-1 rounded border border-[#D8C9B8] text-xs font-bold">-</button>'
        + '<input type="number" min="1" max="30" value="' + state.orderBowls.length + '" onchange="setOrderQty(this.value)" class="w-12 text-center py-1 rounded border border-[#D8C9B8] text-xs font-bold tabular" />'
        + '<button type="button" onclick="setOrderQty(' + (state.orderBowls.length + 1) + ')" class="px-2.5 py-1 rounded border border-[#D8C9B8] text-xs font-bold">+</button>'
        + '</div></div>';

      state.orderBowls.forEach(function(b, idx) {
        var unit = bowlUnitPrice(b);
        h += '<div class="rounded-xl border border-[#E2D5C5] bg-[#FAF7F2]/60 p-4 space-y-3">'
          + '<div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EFE6DA]">'
          + '<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded bg-[#181513] text-white text-xs font-bold tabular">Pedido #' + (idx + 1) + '</span>'
          + (idx > 0 ? '<button type="button" onclick="repeatPrevBowl(' + idx + ')" class="px-2.5 py-1 rounded bg-[#FFF3EA] border border-[#F3C8A8] text-[#9A3E08] text-xs font-semibold">Repetir pedido anterior</button>' : '')
          + '</div><span class="tabular text-xs font-bold text-[#64101B]">' + (isPlan ? (unit > 0 ? 'Plan + ' + money(unit) : '1 almuerzo del plan') : money(unit)) + '</span></div>';

        h += '<div><div class="text-[11px] font-bold uppercase mb-1">Base (1)</div><div class="flex flex-wrap gap-1.5">'
          + (m.bases || []).map(function(it){
            var on = b.base === it;
            return '<button type="button" onclick="state.orderBowls[' + idx + '].base=\\'' + esc(it) + '\\';render();" class="px-2.5 py-1 rounded-lg border text-xs ' + (on ? 'bg-[#181513] text-white border-[#181513]' : 'bg-white border-[#D8C9B8]') + '">' + esc(it) + '</button>';
          }).join('') + '</div></div>';

        h += '<div class="space-y-2"><div class="text-[11px] font-bold uppercase text-[#64101B]">Proteína (1)</div><div class="flex flex-wrap gap-1.5">'
          + (m.proteins || []).map(function(it){
            var on = b.protein === it;
            return '<button type="button" onclick="state.orderBowls[' + idx + '].protein=\\'' + esc(it) + '\\';render();" class="px-2.5 py-1 rounded-lg border text-xs ' + (on ? 'bg-[#64101B] text-white border-[#64101B]' : 'bg-white border-[#E6B8BE]') + '">' + esc(it) + '</button>';
          }).join('') + '</div>'
          + '<button type="button" onclick="state.orderBowls[' + idx + '].manualExtra=!state.orderBowls[' + idx + '].manualExtra;render();" class="px-2.5 py-1 rounded-lg border text-xs font-semibold ' + (b.manualExtra ? 'bg-[#64101B] text-white border-[#64101B]' : 'bg-white text-[#64101B] border-[#E6B8BE]') + '">' + (b.manualExtra ? '✓ Proteína extra manual (+$6.000)' : '+ Añadir proteína extra manual (+$6.000)') + '</button>'
          + (b.manualExtra ? '<div class="flex flex-wrap gap-1.5 pt-1">' + (m.proteins || []).map(function(it){
            var on = b.extraProtein === it;
            return '<button type="button" onclick="state.orderBowls[' + idx + '].extraProtein=\\'' + esc(it) + '\\';render();" class="px-2 py-1 rounded border text-xs ' + (on ? 'bg-[#64101B] text-white border-[#64101B]' : 'bg-white border-[#E6B8BE]') + '">' + esc(it) + '</button>';
          }).join('') + '</div>' : '')
          + '</div>';

        h += '<div><div class="text-[11px] font-bold uppercase text-[#EB6B1D] mb-1">Acompañamientos (' + b.sides.length + '/' + maxSides + ')</div><div class="flex flex-wrap gap-1.5">'
          + (m.sides || []).map(function(it){
            var on = b.sides.indexOf(it) !== -1;
            return '<button type="button" onclick="toggleBowlSide(' + idx + ',\\'' + esc(it) + '\\')" class="px-2.5 py-1 rounded-lg border text-xs ' + (on ? 'bg-[#EB6B1D] text-white border-[#EB6B1D]' : 'bg-white border-[#F3C8A8]') + '">' + esc(it) + '</button>';
          }).join('') + '</div></div>';

        h += '<div><div class="text-[11px] font-bold uppercase mb-1">Arma tu ensalada con toppings</div><div class="flex flex-wrap gap-1.5">'
          + (m.salads || []).map(function(it){
            var on = b.salads.indexOf(it) !== -1;
            return '<button type="button" onclick="toggleBowlSalad(' + idx + ',\\'' + esc(it) + '\\')" class="px-2.5 py-1 rounded-lg border text-xs ' + (on ? 'bg-[#181513] text-white border-[#181513]' : 'bg-white border-[#D8C9B8]') + '">' + esc(it) + '</button>';
          }).join('') + '</div></div>';

        h += '<div class="pt-2 border-t border-[#EFE6DA] flex flex-wrap items-center justify-between gap-2">'
          + '<div class="flex flex-wrap gap-1.5">'
          + '<button type="button" onclick="state.orderBowls[' + idx + '].soup=!state.orderBowls[' + idx + '].soup;render();" class="px-2.5 py-1 rounded-lg border text-xs ' + (b.soup ? 'bg-[#EB6B1D] text-white border-[#EB6B1D]' : 'bg-white border-[#D8C9B8]') + '">🥣 ' + (b.soup ? esc((m.soupOrCream && m.soupOrCream[0]) || 'Sopa del día') : 'Sin sopa') + '</button>'
          + '<button type="button" onclick="state.orderBowls[' + idx + '].juice=!state.orderBowls[' + idx + '].juice;render();" class="px-2.5 py-1 rounded-lg border text-xs ' + (b.juice ? 'bg-[#64101B] text-white border-[#64101B]' : 'bg-white border-[#D8C9B8]') + '">🥤 ' + (b.juice ? esc((m.juices && m.juices[0]) || 'Jugo del día') : 'Sin jugo') + '</button>'
          + '</div>'
          + '<button type="button" onclick="state.orderBowls[' + idx + '].soup=false;state.orderBowls[' + idx + '].juice=false;render();" class="text-xs font-semibold text-[#64101B] underline">Solo el almuerzo</button>'
          + '</div></div>';
      });
      h += '</div>';

      h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-3">'
        + '<div class="grid md:grid-cols-2 gap-3">'
        + '<input required value="' + esc(state.orderForm.name) + '" oninput="state.orderForm.name=this.value" placeholder="Nombre completo" class="px-3 py-2.5 rounded-lg border border-[#D8C9B8] text-sm" />'
        + '<input required value="' + esc(state.orderForm.phone) + '" oninput="state.orderForm.phone=this.value" placeholder="WhatsApp" class="px-3 py-2.5 rounded-lg border border-[#D8C9B8] text-sm" />'
        + '<input required list="addrSuggestions" value="' + esc(state.orderForm.addr) + '" oninput="state.orderForm.addr=this.value" placeholder="🔍 Dirección de entrega" class="px-3 py-2.5 rounded-lg border border-[#D8C9B8] text-sm" />'
        + '<datalist id="addrSuggestions">' + savedAddrs.map(function(a){ return '<option value="' + esc(a) + '"></option>'; }).join('') + '</datalist>'
        + '<input value="' + esc(state.orderForm.time) + '" oninput="state.orderForm.time=this.value" placeholder="Hora entrega" class="px-3 py-2.5 rounded-lg border border-[#D8C9B8] text-sm" />'
        + '</div>'
        + (isPlan
          ? '<input required value="' + esc(state.orderForm.planCode) + '" oninput="state.orderForm.planCode=this.value" placeholder="Código único del plan (ej. CAT-1235-TRE)" class="w-full px-3 py-2.5 rounded-lg border border-[#D99DA6] bg-[#FAF7F2] text-sm tabular" />'
          : '<div class="space-y-2"><div class="p-3 rounded-lg bg-[#FFF3EA] border border-[#F3C8A8] text-xs text-[#7C3409]"><strong>$19.900 + envío variable:</strong> al enviar tu solicitud, Catatumbo calcula el domicilio y te responde por WhatsApp.</div>'
            + ((state.showBbvaToClient || state.showNequiToClient) ? '<div class="p-3 rounded-lg bg-[#FAF7F2] border border-[#D8C9B8] space-y-2 text-xs"><div class="font-bold">Métodos de pago habilitados por Catatumbo:</div><div class="grid sm:grid-cols-2 gap-2">'
              + (state.showBbvaToClient ? '<div class="flex justify-between items-center p-2 bg-white rounded border border-[#E2D5C5]"><div><span class="text-[10px] font-bold text-[#64101B] block">LLAVE BBVA</span><strong class="tabular">' + esc(state.bbvaKey) + '</strong></div><button type="button" onclick="copyText(\\'' + esc(state.bbvaKey) + '\\',\\'Llave BBVA\\')" class="px-2 py-1 rounded bg-[#181513] text-white text-[11px]">Copiar</button></div>' : '')
              + (state.showNequiToClient ? '<div class="flex justify-between items-center p-2 bg-white rounded border border-[#E2D5C5]"><div><span class="text-[10px] font-bold text-[#EB6B1D] block">NEQUI</span><strong class="tabular">' + esc(state.nequiNumber) + '</strong></div><button type="button" onclick="copyText(\\'' + esc(state.nequiNumber) + '\\',\\'Nequi\\')" class="px-2 py-1 rounded bg-[#181513] text-white text-[11px]">Copiar</button></div>' : '')
              + '</div></div>' : '')
            + '</div>')
        + '<div class="flex justify-between items-center pt-2 font-bold"><span>Total (' + state.orderBowls.length + ' pedido/s)</span><span class="tabular text-[#64101B]">' + (isPlan ? (totalCOP > 0 ? 'Plan + ' + money(totalCOP) : 'Sin costo (Plan)') : money(totalCOP) + ' + envío') + '</span></div>'
        + '<button class="w-full py-3 rounded-lg bg-[#EB6B1D] text-white font-semibold text-sm">Enviar Pedido</button>'
        + '</div></form></div>';
      return h;
    }

    function submitOrder(e) {
      e.preventDefault();
      var pay = state.orderMode;
      var planCode = (state.orderForm.planCode || '').toUpperCase().trim();
      var orderItems = state.orderBowls.map(function(b, idx){
        var prots = b.manualExtra ? (b.protein + ' + ' + b.extraProtein) : b.protein;
        var desc = 'Base: ' + b.base + ' · Proteína: ' + prots + ' · Acompañamientos: ' + b.sides.join(', ') + ' · Ensalada: ' + b.salads.join(', ') + ' · ' + (b.soup ? 'Con sopa' : 'Sin sopa') + ' · ' + (b.juice ? 'Con jugo' : 'Sin jugo');
        return { id: 'bowl-' + Date.now() + '-' + idx, name: 'Almuerzo #' + (idx + 1), quantity: 1, unitPrice: bowlUnitPrice(b), isCoveredByPlan: pay === 'plan_tiquetera', details: desc };
      });
      var totalCOP = orderItems.reduce(function(s, it){ return s + it.unitPrice; }, 0);
      var payload = {
        id: 'ord-' + Date.now(),
        orderCode: 'PED-' + Math.floor(1000 + Math.random() * 8999),
        createdAt: new Date().toISOString(),
        deliveryTime: state.orderForm.time,
        customerName: state.orderForm.name,
        customerPhone: state.orderForm.phone,
        deliveryAddress: state.orderForm.addr,
        deliveryNeighborhood: 'Bogotá',
        items: orderItems,
        totalCOP: totalCOP,
        paymentMethod: pay,
        planCardCode: pay === 'plan_tiquetera' ? planCode : '',
        status: 'pendiente'
      };
      apiPost('createOrder', payload).then(function(){
        if (pay === 'plan_tiquetera' && planCode) {
          apiPost('deductOrderFromPlan', { orderId: payload.id, cardCode: planCode, count: orderItems.length });
        }
        state.notice = 'Pedido ' + payload.orderCode + ' guardado en Pedidos en Cola.';
        state.tab = 'cola';
        render();
      });
    }

    function renderAdminView() {
      if (!state.adminUnlocked) {
        return '<div class="max-w-sm mx-auto bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-4">'
          + '<h1 class="font-display text-2xl font-bold">Panel Administrativo</h1>'
          + '<form onsubmit="unlockAdmin(event)" class="space-y-3">'
          + '<input id="pinInput" type="password" placeholder="PIN de administrador" class="w-full px-3 py-2.5 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<button class="w-full py-2.5 rounded-lg bg-[#181513] text-white text-sm font-semibold">Ingresar</button>'
          + '</form></div>';
      }
      var h = '<div class="space-y-6"><div class="flex flex-wrap justify-between items-center gap-4">'
        + '<div><h1 class="font-display text-3xl font-bold">Administración Catatumbo</h1>'
        + '<button onclick="toggleStore()" class="mt-2 px-3 py-1 rounded border text-xs font-semibold">' + (state.storeOpen ? '● Local abierto (clic para cerrar)' : '○ Local cerrado (clic para abrir)') + '</button></div>'
        + '<div class="flex flex-wrap gap-2">'
        + adminTabBtn('menu', 'Menú Rápido')
        + adminTabBtn('carta', 'Menú Visual (HD)')
        + adminTabBtn('clients', 'Clientes y Tiqueteras')
        + adminTabBtn('orders', 'Pedidos')
        + adminTabBtn('expenses', 'Gastos y Facturas')
        + adminTabBtn('payments', 'Métodos de Pago')
        + '</div></div>';

      if (state.adminSubTab === 'carta') {
        h += '<div class="space-y-4">'
          + '<div class="bg-white border border-[#E2D5C5] rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">'
          + '<div><h2 class="font-bold text-lg">Editar Menú Visual en HD</h2><p class="text-xs text-[#66584E]">Sube cada página en HD o pega su enlace. Luego guarda y exporta tu index.html único.</p></div>'
          + '<div class="flex flex-wrap gap-2">'
          + '<button type="button" onclick="saveVisualMenu()" class="px-4 py-2 rounded-lg bg-[#EB6B1D] text-white text-xs font-semibold">Guardar Menú HD</button>'
          + '<button type="button" onclick="exportSelfHtml()" class="px-4 py-2 rounded-lg bg-[#181513] text-white text-xs font-semibold">Descargar index.html (1 archivo GitHub)</button>'
          + '</div></div>'
          + '<label class="flex items-center justify-between p-4 rounded-xl bg-white border border-[#E2D5C5] text-sm cursor-pointer">'
          + '<span><strong>Mostrar únicamente mis imágenes HD subidas</strong> (oculta bloques de texto sin foto)</span>'
          + '<input type="checkbox" ' + (state.hideDefaultMenuCards ? 'checked' : '') + ' onchange="state.hideDefaultMenuCards=this.checked;render();" /></label>'
          + '<div class="grid md:grid-cols-2 gap-4">';
        state.visualMenuSlots.forEach(function(sl, i){
          h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-4 space-y-3">'
            + '<div class="flex items-center justify-between gap-2">'
            + '<input value="' + esc(sl.title) + '" oninput="state.visualMenuSlots[' + i + '].title=this.value" class="flex-1 px-2.5 py-1.5 rounded border border-[#D8C9B8] text-xs font-bold" />'
            + '<label class="text-xs flex items-center gap-1"><input type="checkbox" ' + (sl.enabled !== false ? 'checked' : '') + ' onchange="state.visualMenuSlots[' + i + '].enabled=this.checked;render();" />Visible</label>'
            + '</div>'
            + (sl.imageUrl ? '<img src="' + esc(sl.imageUrl) + '" class="w-full max-h-48 object-contain rounded-lg border border-[#E2D5C5] bg-[#FAF7F2]" />' : '<div class="py-6 text-center text-xs text-[#8C7B6E] border border-dashed border-[#D8C9B8] rounded-lg">Espacio #' + (i + 1) + ' (tarjeta base activa)</div>')
            + '<div class="flex flex-wrap gap-2 items-center">'
            + '<label class="px-3 py-1.5 rounded-lg bg-[#64101B] text-white text-xs font-semibold cursor-pointer">Subir imagen HD<input type="file" accept="image/*" class="hidden" onchange="uploadSlotImg(' + i + ',this.files[0]);this.value=\\'\\';" /></label>'
            + (sl.imageUrl ? '<button type="button" onclick="state.visualMenuSlots[' + i + '].imageUrl=\\'\\';render();" class="px-2.5 py-1.5 rounded border border-[#D8C9B8] text-xs text-[#64101B]">Quitar</button>' : '')
            + '</div>'
            + '<input type="url" value="' + (sl.imageUrl && sl.imageUrl.indexOf('data:') === 0 ? '' : esc(sl.imageUrl)) + '" oninput="state.visualMenuSlots[' + i + '].imageUrl=this.value" placeholder="O pega URL de imagen HD" class="w-full px-2.5 py-1.5 rounded border border-[#D8C9B8] text-xs tabular" />'
            + '</div>';
        });
        h += '</div><button type="button" onclick="addVisualSlot()" class="px-4 py-2 rounded-lg border border-[#D8C9B8] bg-white text-xs font-semibold">+ Agregar otro espacio HD</button></div>';
      } else if (state.adminSubTab === 'menu') {
        h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-5">';
        [['bases','bases','🍚 Bases'],['proteins','proteins','🍗 Proteínas'],['sides','sides','🥘 Acompañamientos'],['salads','salads','🥗 Toppings'],['soupOrCream','soups','🥣 Sopa'],['juices','juices','🥤 Jugo']].forEach(function(pair){
          var selected = state.dailyMenu[pair[0]] || [];
          var opts = state.presets[pair[1]] || [];
          h += '<div class="space-y-2"><div class="text-xs font-bold uppercase text-[#5A4D44]">' + pair[2] + '</div><div class="flex flex-wrap gap-2">';
          opts.forEach(function(opt){
            var on = selected.indexOf(opt.label) !== -1;
            var st = CAPSULE_STYLES[opt.colorKey] || CAPSULE_STYLES.naranja;
            h += '<button onclick="toggleCap(\\'' + pair[0] + '\\',\\'' + esc(opt.label) + '\\')" style="background:' + (on ? st.active : st.idleBg) + ';color:' + (on ? st.activeText : st.idleText) + ';border-color:' + st.border + ';" class="px-3 py-1.5 rounded-lg border text-xs font-medium">' + (on ? '✓ ' : '') + esc(opt.label) + '</button>';
          });
          h += '</div></div>';
        });
        h += '<button onclick="publishMenu()" class="px-5 py-3 rounded-lg bg-[#EB6B1D] text-white font-semibold text-sm">Publicar Menú de Hoy</button></div>';
      } else if (state.adminSubTab === 'clients') {
        h += '<div class="grid lg:grid-cols-3 gap-6">'
          + '<form onsubmit="addClient(event)" class="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-3">'
          + '<h2 class="font-bold text-base">Registrar Nuevo Plan</h2>'
          + '<input required id="cliName" placeholder="Nombre del cliente" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<input required id="cliPhone" placeholder="Número celular" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<input id="cliAddr" placeholder="Dirección frecuente" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<input id="cliCode" placeholder="Código único (opcional)" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<button class="w-full py-2.5 rounded-lg bg-[#64101B] text-white text-sm font-semibold">Crear Tiquetera</button></form>'
          + '<div class="lg:col-span-2 bg-white border border-[#E2D5C5] rounded-xl p-5 overflow-x-auto">'
          + '<table class="w-full text-sm"><thead><tr class="text-left border-b border-[#E2D5C5]"><th class="py-2">Código</th><th>Cliente</th><th>Saldo</th><th class="text-right">Acciones</th></tr></thead><tbody>';
        state.clients.forEach(function(c){
          h += '<tr class="border-b border-[#F2EAE0]"><td class="py-2 tabular font-semibold">' + esc(c.cardCode) + '</td><td>' + esc(c.name) + '<div class="text-xs text-[#66584E]">' + esc(c.phone) + (c.address ? ' · ' + esc(c.address) : '') + '</div></td><td class="tabular font-bold">' + c.remainingLunches + ' / ' + c.totalLunches + '</td><td class="text-right space-x-2">'
            + '<button onclick="redeemOne(\\'' + esc(c.cardCode) + '\\')" class="px-2.5 py-1 rounded bg-[#EB6B1D] text-white text-xs">-1</button>'
            + '<button onclick="renewTen(\\'' + esc(c.cardCode) + '\\')" class="px-2.5 py-1 rounded bg-[#181513] text-white text-xs">Renovar</button></td></tr>';
        });
        h += '</tbody></table></div></div>';
      } else if (state.adminSubTab === 'orders') {
        h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-3">';
        state.orders.forEach(function(o){
          h += '<div class="border-b border-[#F2EAE0] pb-3 flex flex-wrap justify-between gap-2 text-sm"><div><strong class="tabular">' + esc(o.orderCode) + '</strong> · ' + esc(o.customerName) + ' (' + esc(o.deliveryAddress) + ')</div>'
            + '<button onclick="apiPost(\\'updateOrderStatus\\',{orderId:\\'' + esc(o.id) + '\\',status:\\'entregado\\'})" class="px-2.5 py-1 rounded bg-[#2D6A4F] text-white text-xs">Entregado</button></div>';
        });
        h += '</div>';
      } else if (state.adminSubTab === 'expenses') {
        var todayD = new Date().toISOString().slice(0, 10);
        h += '<div class="grid lg:grid-cols-3 gap-6">'
          + '<form onsubmit="addExpense(event)" class="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-3">'
          + '<h2 class="font-bold text-base">Registrar Gasto o Factura</h2>'
          + '<select id="expCat" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm"><option value="gasto_diario">Gasto diario</option><option value="inventario">Reponer inventario</option><option value="salario">Salario</option><option value="factura">Factura a pagar</option></select>'
          + '<input required id="expDate" type="date" value="' + todayD + '" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<input required id="expDesc" placeholder="Descripción" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<input required id="expAmt" type="number" min="100" placeholder="Monto COP" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<input id="expDue" type="date" title="Fecha límite del mes" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<select id="expSt" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm"><option value="pagado">Pagado</option><option value="pendiente">Pendiente por pagar</option></select>'
          + '<button class="w-full py-2.5 rounded-lg bg-[#64101B] text-white text-sm font-semibold">Guardar Movimiento</button></form>'
          + '<div class="lg:col-span-2 bg-white border border-[#E2D5C5] rounded-xl p-5 overflow-x-auto"><table class="w-full text-sm"><thead><tr class="text-left border-b border-[#E2D5C5]"><th class="py-2">Fecha</th><th>Detalle</th><th class="text-right">Monto</th><th class="text-right">Estado</th></tr></thead><tbody>';
        state.expenses.forEach(function(ex){
          h += '<tr class="border-b border-[#F2EAE0]"><td class="py-2 tabular text-xs">' + esc(ex.dateISO) + '</td><td><strong>' + esc(ex.description) + '</strong><div class="text-xs text-[#66584E]">' + esc(ex.category) + (ex.dueDate ? ' · Límite: ' + esc(ex.dueDate) : '') + '</div></td><td class="text-right tabular font-bold">' + money(ex.amountCOP) + '</td><td class="text-right space-x-1"><button onclick="apiPost(\\'toggleExpenseStatus\\',{expenseId:\\'' + esc(ex.id) + '\\'})" class="px-2 py-1 rounded border text-xs">' + esc(ex.status) + '</button><button onclick="apiPost(\\'deleteExpense\\',{expenseId:\\'' + esc(ex.id) + '\\'})" class="px-2 py-1 rounded text-xs text-[#64101B]">×</button></td></tr>';
        });
        h += '</tbody></table></div></div>';
      } else {
        h += '<form onsubmit="savePayCfg(event)" class="max-w-xl bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-4">'
          + '<h2 class="font-bold text-lg">Métodos de Pago de Catatumbo</h2>'
          + '<label class="flex items-center justify-between p-3 rounded-lg border border-[#D8C9B8]"><span class="text-sm font-semibold">Mostrar Llave BBVA al cliente</span><input type="checkbox" id="cfgShowBbva" ' + (state.showBbvaToClient ? 'checked' : '') + ' /></label>'
          + '<input id="cfgBbva" value="' + esc(state.bbvaKey) + '" placeholder="@bbva3147643790" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm tabular" />'
          + '<label class="flex items-center justify-between p-3 rounded-lg border border-[#D8C9B8]"><span class="text-sm font-semibold">Mostrar Nequi al cliente</span><input type="checkbox" id="cfgShowNequi" ' + (state.showNequiToClient ? 'checked' : '') + ' /></label>'
          + '<input id="cfgNequi" value="' + esc(state.nequiNumber) + '" placeholder="314 764 3790" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm tabular" />'
          + '<button class="px-5 py-2.5 rounded-lg bg-[#EB6B1D] text-white text-sm font-semibold">Guardar y Mostrar al Cliente</button>'
          + '</form>';
      }
      h += '</div>';
      return h;
    }

    function adminTabBtn(id, label) {
      var active = state.adminSubTab === id;
      return '<button onclick="state.adminSubTab=\\'' + id + '\\';render();" class="px-3 py-1.5 rounded-lg text-xs font-semibold ' + (active ? 'bg-[#181513] text-white' : 'bg-white border border-[#E2D5C5]') + '">' + label + '</button>';
    }

    function unlockAdmin(e) {
      e.preventDefault();
      if (document.getElementById('pinInput').value === CONFIG.DEFAULT_PIN) {
        state.adminUnlocked = true;
        syncAll();
      } else {
        state.notice = 'PIN incorrecto.';
      }
      render();
    }

    function toggleStore() {
      state.storeOpen = !state.storeOpen;
      apiPost('updateConfig', { storeOpen: state.storeOpen });
      render();
    }

    function toggleCap(menuKey, label) {
      var arr = state.dailyMenu[menuKey] || [];
      var idx = arr.indexOf(label);
      if (idx === -1) arr.push(label); else arr.splice(idx, 1);
      state.dailyMenu[menuKey] = arr;
      render();
    }

    function publishMenu() {
      state.dailyMenu.dateISO = new Date().toISOString().slice(0, 10);
      apiPost('saveDailyMenu', { dailyMenu: state.dailyMenu, presets: state.presets }).then(function(){
        state.notice = 'Menú del día publicado.';
        state.tab = 'menu';
        render();
      });
    }

    function addClient(e) {
      e.preventDefault();
      apiPost('registerClient', {
        name: document.getElementById('cliName').value,
        phone: document.getElementById('cliPhone').value,
        address: document.getElementById('cliAddr').value,
        cardCode: document.getElementById('cliCode').value
      });
    }

    function addExpense(e) {
      e.preventDefault();
      apiPost('saveExpense', {
        id: 'exp-' + Date.now(),
        dateISO: document.getElementById('expDate').value,
        category: document.getElementById('expCat').value,
        description: document.getElementById('expDesc').value,
        amountCOP: Number(document.getElementById('expAmt').value || 0),
        dueDate: document.getElementById('expDue').value,
        status: document.getElementById('expSt').value
      });
    }

    function savePayCfg(e) {
      e.preventDefault();
      apiPost('updateConfig', {
        bbvaKey: document.getElementById('cfgBbva').value,
        nequiNumber: document.getElementById('cfgNequi').value,
        showBbvaToClient: document.getElementById('cfgShowBbva').checked,
        showNequiToClient: document.getElementById('cfgShowNequi').checked
      }).then(function(){ state.notice = 'Métodos de pago actualizados.'; render(); });
    }

    function redeemOne(code) { apiPost('redeemLunch', { cardCode: code, count: 1, note: 'Bowl tradicional' }); }
    function renewTen(code) { apiPost('renewPlan', { cardCode: code, addCount: 10 }); }

    function addVisualSlot() {
      state.visualMenuSlots.push({ id: 'slot-extra-' + Date.now(), title: 'Página ' + (state.visualMenuSlots.length + 1) + ' · Hoja HD', imageUrl: '', enabled: true });
      render();
    }

    function uploadSlotImg(idx, file) {
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function() {
        var dataUrl = String(reader.result || '');
        var img = new Image();
        img.onload = function() {
          var maxW = 1440;
          var scale = img.width > maxW ? maxW / img.width : 1;
          var w = Math.round(img.width * scale);
          var h = Math.round(img.height * scale);
          var cv = document.createElement('canvas');
          cv.width = w; cv.height = h;
          cv.getContext('2d').drawImage(img, 0, 0, w, h);
          var webp = cv.toDataURL('image/webp', 0.88);
          state.visualMenuSlots[idx].imageUrl = (webp.indexOf('data:image/webp') === 0 && webp.length < dataUrl.length) ? webp : cv.toDataURL('image/jpeg', 0.88);
          state.visualMenuSlots[idx].enabled = true;
          render();
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    }

    function saveVisualMenu() {
      try { localStorage.setItem('cat_visual_slots', JSON.stringify(state.visualMenuSlots)); } catch(e) {}
      localStorage.setItem('cat_visual_hide', String(state.hideDefaultMenuCards));
      if (CONFIG.APPS_SCRIPT_URL) {
        apiPost('updateConfig', { visualMenuSlots: state.visualMenuSlots, hideDefaultMenuCards: state.hideDefaultMenuCards });
      }
      state.notice = 'Menú Visual HD guardado. Ya puedes ver la pestaña Menú o descargar tu index.html actualizado.';
      render();
    }

    function exportSelfHtml() {
      var clone = document.documentElement.cloneNode(true);
      var appEl = clone.querySelector('#app');
      if (appEl) appEl.innerHTML = '';
      var seedEl = clone.querySelector('#cat-seed');
      if (seedEl) {
        seedEl.textContent = JSON.stringify({
          visualMenuSlots: state.visualMenuSlots,
          hideDefaultMenuCards: state.hideDefaultMenuCards
        }).replace(/</g, '\\\\u003c');
      }
      var htmlOut = '<!doctype html>\\n' + clone.outerHTML;
      var blob = new Blob([htmlOut], { type: 'text/html;charset=utf-8' });
      var href = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = href; a.download = 'index.html'; a.click();
      URL.revokeObjectURL(href);
    }

    syncAll();
    render();
  </script>
</body>
</html>`;
}
