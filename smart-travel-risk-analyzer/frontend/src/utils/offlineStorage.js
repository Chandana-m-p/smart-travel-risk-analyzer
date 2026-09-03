const STORAGE_KEY = 'sentinel_offline_reports';

export function saveOfflineReport(report) {
  if (!report || !report.id) return false;
  try {
    const existing = getOfflineReports();
    const updated = existing.filter(r => String(r.id) !== String(report.id));
    updated.unshift({
      ...report,
      savedAt: new Date().toISOString()
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return true;
  } catch (err) {
    console.error('Failed to save offline report:', err);
    return false;
  }
}

export function getOfflineReports() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error('Failed to read offline reports:', err);
    return [];
  }
}

export function isReportSavedOffline(id) {
  if (!id) return false;
  const reports = getOfflineReports();
  return reports.some(r => String(r.id) === String(id));
}

export function deleteOfflineReport(id) {
  try {
    const existing = getOfflineReports();
    const filtered = existing.filter(r => String(r.id) !== String(id));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch (err) {
    console.error('Failed to delete offline report:', err);
    return false;
  }
}
