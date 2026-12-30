'use client';
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */

import { useState, useEffect } from 'react';
import { FolderCheck, Search, Download, Eye, FileText, Image as ImageIcon, Calendar, User, ShoppingBag, ExternalLink, X, RefreshCw } from 'lucide-react';
import { formatDateTime, formatOrderId } from '@/lib/utils';
import { toast } from '@/components/ui/Toast';

export default function AdminUploadsPage() {
  const [uploads, setUploads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [previewItem, setPreviewItem] = useState<any | null>(null);

  const fetchUploads = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/uploads');
      if (res.ok) {
        const data = await res.json();
        setUploads(data.uploads || []);
      } else {
        toast.error('Failed to load user uploads.');
      }
    } catch (error) {
      console.error(error);
      toast.error('Error connecting to server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUploads();
  }, []);

  const filteredUploads = uploads.filter((item) => {
    const userName = item.user?.name || 'Customer';
    const userEmail = item.user?.email || '';
    const fileName = item.documentName || '';
    const orderId = formatOrderId(item._id, item.createdAt);
    const serviceTitles = item.serviceName || '';

    const query = searchQuery.toLowerCase();
    return (
      userName.toLowerCase().includes(query) ||
      userEmail.toLowerCase().includes(query) ||
      fileName.toLowerCase().includes(query) ||
      orderId.toLowerCase().includes(query) ||
      serviceTitles.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="adm-card flex flex-col justify-between gap-4 border-[#8B5CF6]/25 p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <p className="sdh-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#A78BFA]">
            Operations · Files
          </p>
          <h1 className="mt-1 flex items-center gap-2 sdh-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            <FolderCheck className="text-[#A78BFA]" size={22} />
            User Uploads Inspector
          </h1>
          <p className="mt-0.5 text-xs font-medium text-[#9B93AC]">
            Audit customer photos, ID proofs, and document attachments ({uploads.length} uploaded files)
          </p>
        </div>
        <button
          type="button"
          onClick={fetchUploads}
          className="flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#1e1b2d] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#8B5CF6]"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          <span>Refresh Files</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white p-4 rounded-3xl border border-gray-200 shadow-2xs">
        <div className="relative max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-600 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Order ID, Customer name, Email, or File name..."
            className="w-full bg-white border-2 border-slate-200 hover:border-violet-200 focus:border-violet-600 rounded-xl pl-10 pr-9 py-2 text-xs font-semibold text-gray-900 placeholder:text-gray-400 focus:ring-4 focus:ring-violet-600/10 outline-none transition-all shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400 hover:text-white bg-slate-200 hover:bg-violet-600 rounded-full w-4.5 h-4.5 flex items-center justify-center transition-all cursor-pointer shadow-2xs"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Content Area */}
      {loading ? (
        <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center text-xs font-bold text-gray-400">
          Loading document attachments...
        </div>
      ) : filteredUploads.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center space-y-3">
          <FolderCheck size={40} className="mx-auto text-gray-300" />
          <h3 className="text-sm font-extrabold text-gray-900">No Uploaded Files Found</h3>
          <p className="text-xs text-gray-500">No customer file uploads match your search filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUploads.map((item) => {
            const isImage = Boolean(
              item.documentUrl?.startsWith('data:image/') ||
              item.documentName?.match(/\.(jpg|jpeg|png|webp|gif|svg|bmp|ico)$/i) ||
              item.documentUrl?.match(/\.(jpg|jpeg|png|webp|gif|svg|bmp|ico)/i)
            );
            const brandedId = formatOrderId(item._id, item.createdAt);

            return (
              <div
                key={item._id}
                className="bg-white rounded-3xl border border-gray-200 shadow-2xs overflow-hidden flex flex-col justify-between hover:border-violet-300 transition-all group"
              >
                <div className="p-5 space-y-4">
                  {/* File Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-10 h-10 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
                        {isImage ? <ImageIcon size={20} /> : <FileText size={20} />}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-gray-900 truncate">
                          {item.documentName || 'Customer Attachment'}
                        </div>
                        <div className="font-mono text-[10px] font-bold text-violet-700">
                          {brandedId}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Document Thumbnail Preview */}
                  {isImage ? (
                    <div
                      onClick={() => setPreviewItem(item)}
                      className="relative aspect-video rounded-2xl bg-slate-900/5 overflow-hidden border border-gray-200 group cursor-pointer flex items-center justify-center"
                    >
                      <img
                        src={item.documentUrl}
                        alt={item.documentName || 'User Upload'}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e: any) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  ) : (
                    <div className="py-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center justify-center gap-2 text-slate-500">
                      <FileText size={32} className="text-slate-400" />
                      <span className="text-[11px] font-bold">Document Attachment</span>
                    </div>
                  )}

                  {/* Customer Info */}
                  <div className="space-y-1 pt-1 text-xs">
                    <div className="flex items-center gap-1.5 text-gray-700 font-bold">
                      <User size={13} className="text-gray-400" />
                      <span>{item.user?.name || 'Customer'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-500 font-medium text-[11px]">
                      <Calendar size={13} className="text-gray-400" />
                      <span>{formatDateTime(item.createdAt)}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="p-4 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setPreviewItem(item)}
                    className="flex-1 py-2 px-3 rounded-xl bg-white hover:bg-violet-50 text-gray-700 hover:text-violet-700 border border-gray-200 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <Eye size={14} /> View Details
                  </button>
                  <a
                    href={item.documentUrl}
                    download={item.documentName || 'customer-attachment'}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2 px-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
                  >
                    <Download size={14} /> Download
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Document Inspector Modal */}
      {previewItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl border border-gray-200">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div>
                <h3 className="text-base font-extrabold text-gray-900">Document Attachment Inspection</h3>
                <p className="text-xs text-gray-500 font-medium mt-0.5">
                  Order ID: <span className="font-mono font-bold text-violet-700">{formatOrderId(previewItem._id, previewItem.createdAt)}</span>
                </p>
              </div>
              <button
                onClick={() => setPreviewItem(null)}
                className="p-1.5 rounded-xl bg-gray-100 text-gray-500 hover:text-gray-900 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              {Boolean(
                previewItem.documentUrl?.startsWith('data:image/') ||
                previewItem.documentName?.match(/\.(jpg|jpeg|png|webp|gif|svg|bmp|ico)$/i) ||
                previewItem.documentUrl?.match(/\.(jpg|jpeg|png|webp|gif|svg|bmp|ico)/i)
              ) ? (
                <div className="max-h-80 overflow-hidden rounded-2xl bg-black/5 flex items-center justify-center p-2">
                  <img
                    src={previewItem.documentUrl}
                    alt={previewItem.documentName || 'Preview'}
                    className="max-h-76 object-contain rounded-xl"
                  />
                </div>
              ) : (
                <div className="p-8 bg-slate-50 rounded-2xl text-center space-y-2 border border-slate-200">
                  <FileText size={40} className="mx-auto text-slate-400" />
                  <p className="text-xs font-bold text-slate-700">{previewItem.documentName || 'Document Attachment'}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-100 text-xs">
                <div>
                  <span className="text-gray-400 font-medium">Customer:</span>
                  <div className="font-extrabold text-gray-900 mt-0.5">{previewItem.user?.name || 'Customer'}</div>
                  <div className="text-[11px] text-gray-500">{previewItem.user?.email || 'N/A'}</div>
                </div>
                <div>
                  <span className="text-gray-400 font-medium">Uploaded Date:</span>
                  <div className="font-bold text-gray-900 mt-0.5">{formatDateTime(previewItem.createdAt)}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setPreviewItem(null)}
                className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold cursor-pointer"
              >
                Close
              </button>
              <a
                href={previewItem.documentUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Download size={14} /> Open Full Attachment
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
