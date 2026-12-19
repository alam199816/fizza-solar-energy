// Estimation logic. Assumptions are configurable here now and will move to the admin (Phase 4/5).
export const calcConfig = {
  appliances: [
    { id: 'fan', name: 'Ceiling fan', w: 75 }, { id: 'led', name: 'LED bulb', w: 9 },
    { id: 'tv', name: 'LED TV', w: 100 }, { id: 'router', name: 'Wi-Fi router', w: 12 },
    { id: 'laptop', name: 'Laptop', w: 65 }, { id: 'cooler', name: 'Air cooler', w: 150 }, { id: 'fridge', name: 'Small refrigerator', w: 150 }
  ],
  inverterPf: 0.8, surgeFactor: 1.3, inverterEfficiency: 0.85, usableDepthOfDischarge: 0.5,
  batteryAh: 150, batteryVoltage: 12,
  solar: { unitsPerKwPerMonth: 120, panelWatts: 540, areaPerKwM2: 10, unitCost: 8 }
}
export function inverterEstimate(qty, hours, cfg = calcConfig) {
  const load = cfg.appliances.reduce((s, a) => s + (qty[a.id] || 0) * a.w, 0)
  if (!load) return null
  const va = Math.ceil((load * cfg.surgeFactor) / cfg.inverterPf / 50) * 50
  const systemV = va <= 1000 ? 12 : va <= 1800 ? 24 : 36
  const wh = Math.ceil((load * hours) / (cfg.inverterEfficiency * cfg.usableDepthOfDischarge))
  const ah = Math.ceil(wh / systemV)
  const parallel = Math.ceil(ah / cfg.batteryAh)
  const series = systemV / cfg.batteryVoltage
  return { load, va, systemV, wh, ah, parallel, series, batteries: parallel * series }
}
export function solarEstimate({ units, bill, type, backup }, cfg = calcConfig.solar) {
  const u = Number(units) || (Number(bill) ? Number(bill) / cfg.unitCost : 0)
  if (!u) return null
  const kw = Math.max(1, Math.round((u / cfg.unitsPerKwPerMonth) * 2) / 2)
  return { kw, panels: Math.ceil((kw * 1000) / cfg.panelWatts), area: Math.round(kw * cfg.areaPerKwM2), needsBattery: type === 'off-grid' || type === 'hybrid' || backup }
}
