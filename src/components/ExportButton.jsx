import { Download, FileDown } from 'lucide-react';
import { useState } from 'react';
import { exportToCSV, getExportFilename } from '../utils/csvExport';

export default function ExportButton({ allCompanies, filteredCompanies, hasFilters }) {
  const [isExporting, setIsExporting] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  const handleExportAll = () => {
    setIsExporting(true);
    try {
      exportToCSV(allCompanies, getExportFilename('filesure_all_companies'));
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export CSV. Please try again.');
    } finally {
      setIsExporting(false);
      setShowOptions(false);
    }
  };

  const handleExportFiltered = () => {
    setIsExporting(true);
    try {
      exportToCSV(filteredCompanies, getExportFilename('filesure_filtered_companies'));
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export CSV. Please try again.');
    } finally {
      setIsExporting(false);
      setShowOptions(false);
    }
  };

  // If no filters are active, just show a simple export button
  if (!hasFilters) {
    return (
      <button
        onClick={handleExportAll}
        disabled={isExporting || allCompanies.length === 0}
        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg transition-colors shadow-sm"
      >
        <Download className="w-4 h-4" />
        {isExporting ? 'Exporting...' : `Export CSV (${allCompanies.length})`}
      </button>
    );
  }

  // If filters are active, show dropdown with options
  return (
    <div className="relative">
      <button
        onClick={() => setShowOptions(!showOptions)}
        disabled={isExporting || allCompanies.length === 0}
        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg transition-colors shadow-sm"
      >
        <Download className="w-4 h-4" />
        Export CSV
      </button>

      {showOptions && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowOptions(false)}
          />

          {/* Dropdown menu */}
          <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
            <div className="py-1">
              <button
                onClick={handleExportAll}
                disabled={isExporting}
                className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-start gap-3">
                  <FileDown className="w-4 h-4 text-gray-500 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      Export All Companies
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {allCompanies.length.toLocaleString()} records
                    </div>
                  </div>
                </div>
              </button>

              <div className="border-t border-gray-100" />

              <button
                onClick={handleExportFiltered}
                disabled={isExporting || filteredCompanies.length === 0}
                className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-start gap-3">
                  <FileDown className="w-4 h-4 text-primary-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      Export Filtered Results
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {filteredCompanies.length.toLocaleString()} records (current view)
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
