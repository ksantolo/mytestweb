/**
 * ============================================================================
 * CATATUMBO — BACKEND GOOGLE APPS SCRIPT (codigo.gs)
 * ============================================================================
 * Dirección: Cra. 9a #61-27, Bogotá | Teléfono: 314 764 3790
 * Dominio destino: catatumbo.app (GitHub Pages / Vercel)
 *
 * INSTRUCCIONES DE INSTALACIÓN:
 * 1. Crea una Hoja de Cálculo en Google Sheets (ej. "Catatumbo_Portal_DB").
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

      // Close previous card for history & assign brand new random card to holder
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
        nextVal ? 'Proteína extra habilitada' : 'Proteína adicional SIN costo redimida',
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
  var digits = q.replace(/\D/g, '');
  if (!q) return [];
  return clients.filter(function (c) {
    var byCode = c.cardCode.toLowerCase().indexOf(q) !== -1;
    var byName = c.name.toLowerCase().indexOf(q) !== -1;
    var byPhone = digits.length >= 3 && c.phone.replace(/\D/g, '').indexOf(digits) !== -1;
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
}
