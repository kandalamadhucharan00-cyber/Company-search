import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getExportFilename } from './csvExport';

describe('CSV Export Utilities', () => {
  beforeEach(() => {
    // Reset date mock before each test
    vi.useRealTimers();
  });

  it('should generate filename with current date', () => {
    const filename = getExportFilename('test');
    expect(filename).toMatch(/^test_\d{4}-\d{2}-\d{2}\.csv$/);
  });

  it('should use default prefix', () => {
    const filename = getExportFilename();
    expect(filename).toMatch(/^filesure_companies_\d{4}-\d{2}-\d{2}\.csv$/);
  });

  it('should handle custom prefixes', () => {
    const filename = getExportFilename('custom_export');
    expect(filename).toMatch(/^custom_export_\d{4}-\d{2}-\d{2}\.csv$/);
  });
});
