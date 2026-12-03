export const WORKSPACE_PRESETS = {
  semua: {
    id: 'semua',
    label: 'Semua Lokasi',
    orgName: 'Solaya',
    itemTypes: 148,
    activeLocations: 4,
    recordedBalances: 312,
    needsAttention: 5,
    safePercent: 94,
    monitoredCount: 148,
    stockIn: 1280,
    stockOut: 435,
    netChange: 845,
    alertTitle: 'Stok rendah: MB-01',
    alertDetail: 'Kemasan Box Kraft M di Gudang Pusat tersisa 50; batas pemesanan 50.',
    recentItems: [
      { code: 'MB-01', name: 'Kemasan Box Kraft M', location: 'Gudang Pusat', qty: 50, unit: 'pack', status: 'rendah' },
      { code: 'EL-14', name: 'Scanner Barcode Wireless', location: 'Office', qty: 18, unit: 'unit', status: 'aman' },
      { code: 'BH-08', name: 'Label Thermal 100x150mm', location: 'Gudang Barat', qty: 240, unit: 'roll', status: 'aman' }
    ]
  },
  'gudang-pusat': {
    id: 'gudang-pusat',
    label: 'Gudang Pusat',
    orgName: 'Solaya',
    itemTypes: 96,
    activeLocations: 1,
    recordedBalances: 96,
    needsAttention: 3,
    safePercent: 97,
    monitoredCount: 96,
    stockIn: 840,
    stockOut: 290,
    netChange: 550,
    alertTitle: 'Stok rendah: MB-01',
    alertDetail: 'Kemasan Box Kraft M di Gudang Pusat mencapai batas minimum 50 pack.',
    recentItems: [
      { code: 'MB-01', name: 'Kemasan Box Kraft M', location: 'Gudang Pusat', qty: 50, unit: 'pack', status: 'rendah' },
      { code: 'PK-22', name: 'Lakban Bening 48mm', location: 'Gudang Pusat', qty: 185, unit: 'roll', status: 'aman' },
      { code: 'BH-04', name: 'Plastik Polymailer L', location: 'Gudang Pusat', qty: 420, unit: 'pack', status: 'aman' }
    ]
  },
  office: {
    id: 'office',
    label: 'Office',
    orgName: 'Solaya',
    itemTypes: 52,
    activeLocations: 1,
    recordedBalances: 52,
    needsAttention: 2,
    safePercent: 96,
    monitoredCount: 52,
    stockIn: 190,
    stockOut: 64,
    netChange: 126,
    alertTitle: 'Stok rendah: AT-09',
    alertDetail: 'Kertas A4 80gsm di Office tersisa 12 rim; batas pemesanan 15 rim.',
    recentItems: [
      { code: 'AT-09', name: 'Kertas A4 80gsm', location: 'Office', qty: 12, unit: 'rim', status: 'rendah' },
      { code: 'EL-14', name: 'Scanner Barcode Wireless', location: 'Office', qty: 18, unit: 'unit', status: 'aman' },
      { code: 'OF-03', name: 'Tinta Printer Pigment', location: 'Office', qty: 24, unit: 'botol', status: 'aman' }
    ]
  }
};
