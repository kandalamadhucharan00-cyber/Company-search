import { Building2, MapPin, Calendar, Hash, AlertCircle } from 'lucide-react';

export default function CompanyCard({ company, isDemoData = false }) {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'inactive':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'strike off':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'amalgamated':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'under process':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow relative">
      {/* Demo Data Label */}
      {isDemoData && (
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded border border-blue-200">
            <AlertCircle className="w-3 h-3" />
            Demo Data
          </span>
        </div>
      )}

      {/* Company Name */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2 pr-20">
          {company.companyName}
        </h3>
        {company.previousName && (
          <p className="text-sm text-gray-500 italic">
            Previously: {company.previousName}
          </p>
        )}
      </div>

      {/* Company Details */}
      <div className="space-y-3">
        {/* CIN */}
        <div className="flex items-start gap-2">
          <Hash className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide">CIN</p>
            <p className="text-sm font-mono text-gray-900">{company.cin}</p>
          </div>
        </div>

        {/* Status and Type */}
        <div className="flex items-start gap-2">
          <Building2 className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Status & Type</p>
            <div className="flex items-center gap-2 mt-1">
              <span className={`px-2 py-0.5 text-xs font-medium rounded border ${getStatusColor(company.status)}`}>
                {company.status}
              </span>
              <span className="text-sm text-gray-600">{company.companyType}</span>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start gap-2">
          <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Location</p>
            <p className="text-sm text-gray-900">{company.city}, {company.state}</p>
          </div>
        </div>

        {/* Incorporation Date */}
        <div className="flex items-start gap-2">
          <Calendar className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Incorporated</p>
            <p className="text-sm text-gray-900">
              {new Date(company.incorporationDate).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
