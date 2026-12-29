import React, { useState, useEffect, useCallback } from 'react';
import {
  X,
  FolderOpen,
  RefreshCw,
  Search,
  Trash2,
  FileText,
  Award,
  Clock,
  ArrowUpRight
} from 'lucide-react';

export default function SavedDocumentsModal({ isOpen, onClose, onLoadItem }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all' | 'letter' | 'certificate'

  const fetchSavedItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [lettersRes, certsRes] = await Promise.all([
        fetch('/api/letters'),
        fetch('/api/certificates')
      ]);

      const lettersJson = await lettersRes.json();
      const certsJson = await certsRes.json();

      if (!lettersRes.ok || !lettersJson.success) {
        throw new Error(lettersJson.message || 'Failed to load saved letters');
      }
      if (!certsRes.ok || !certsJson.success) {
        throw new Error(certsJson.message || 'Failed to load saved certificates');
      }

      const letterItems = (lettersJson.letters || []).map((doc) => ({
        ...doc,
        _kind: 'letter',
        _key: `letter-${doc.id}`,
        _displayName: doc.candidateName || 'Unnamed Candidate',
        _displayRef: doc.refNo || '—',
        _displayType: doc.templateName || doc.templateId || 'Letter',
        _displayDate: doc.date || '—',
        _sortTime: doc.updatedAt || doc.createdAt || ''
      }));

      const certItems = (certsJson.certificates || []).map((doc) => ({
        ...doc,
        _kind: 'certificate',
        _key: `cert-${doc.certificateCode}`,
        _displayName: doc.name || 'Unnamed Recipient',
        _displayRef: doc.certificateCode || '—',
        _displayType:
          doc.templateType === 'uttirna'
            ? 'Uttirna Certificate'
            : 'CodeDrift Certificate',
        _displayDate: doc.issueDate || '—',
        _sortTime: doc.updatedAt || doc.createdAt || ''
      }));

      const combined = [...letterItems, ...certItems].sort((a, b) =>
        String(b._sortTime).localeCompare(String(a._sortTime))
      );

      setItems(combined);
    } catch (err) {
      setError(err.message || 'Failed to load saved documents');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      fetchSavedItems();
    }
  }, [isOpen, fetchSavedItems]);

  if (!isOpen) return null;

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete saved record for "${item._displayName}"?`)) return;
    try {
      const url =
        item._kind === 'letter'
          ? `/api/letters/${encodeURIComponent(item.id)}`
          : `/api/certificates/${encodeURIComponent(item.certificateCode)}`;
      const res = await fetch(url, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Delete failed');
      }
      setItems((prev) => prev.filter((x) => x._key !== item._key));
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const filtered = items.filter((item) => {
    if (filterType !== 'all' && item._kind !== filterType) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      (item._displayName || '').toLowerCase().includes(q) ||
      (item._displayRef || '').toLowerCase().includes(q) ||
      (item._displayType || '').toLowerCase().includes(q) ||
      (item.candidateEmail || '').toLowerCase().includes(q)
    );
  });

  const formatDateTime = (iso) => {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return iso;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <FolderOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white leading-tight">
                Saved Certificates &amp; Letters
              </h2>
              <p className="text-[11px] text-slate-400">
                {items.length} saved record(s) in MongoDB
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchSavedItems}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="px-5 py-3 border-b border-slate-800 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-slate-900/80">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, ref/code, email, or document type..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-9 pr-3 py-1.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start">
            {[
              { id: 'all', label: 'All' },
              { id: 'letter', label: 'Letters' },
              { id: 'certificate', label: 'Certificates' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterType(tab.id)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  filterType === tab.id
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 custom-scrollbar">
          {error && (
            <div className="bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs rounded-xl p-3">
              {error}
            </div>
          )}

          {loading ? (
            <div className="py-12 text-center text-sm text-slate-400">
              Loading saved documents...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <FolderOpen className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-300">
                {items.length === 0 ? 'No saved documents yet' : 'No matching documents found'}
              </p>
              <p className="text-xs text-slate-500">
                {items.length === 0
                  ? 'Click the Save button in the navbar to store a letter or certificate.'
                  : 'Try adjusting your search or filter.'}
              </p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item._key}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                      item._kind === 'letter'
                        ? 'bg-blue-500/15 border-blue-500/30 text-blue-400'
                        : 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                    }`}
                  >
                    {item._kind === 'letter' ? (
                      <FileText className="w-4 h-4" />
                    ) : (
                      <Award className="w-4 h-4" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="font-bold text-sm text-white truncate">
                        {item._displayName}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                        {item._displayType}
                      </span>
                    </div>

                    <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-400 mt-1">
                      <span className="font-mono text-emerald-400">{item._displayRef}</span>
                      <span>Date: {item._displayDate}</span>
                      {item.candidateEmail && (
                        <span className="text-sky-400">{item.candidateEmail}</span>
                      )}
                      {item._sortTime && (
                        <span className="flex items-center gap-1 text-slate-500">
                          <Clock className="w-3 h-3" />
                          {formatDateTime(item._sortTime)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => onLoadItem(item)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition cursor-pointer"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 transition cursor-pointer"
                    title="Delete saved record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
