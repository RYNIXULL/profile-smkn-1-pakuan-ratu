import React, { useRef, useEffect, useState } from 'react';
import DOMPurify from 'dompurify';
import { api } from '../../lib/api';
import { toast } from '../../stores/toastStore';
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Heading2,
  Heading3,
  Pilcrow,
  Quote,
  ImagePlus,
  RemoveFormatting,
  Eye,
  Code2,
  Loader2,
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeight?: string;
  allowImageUpload?: boolean;
  allowHtmlMode?: boolean;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  placeholder = 'Tulis konten di sini...',
  minHeight = '320px',
  allowImageUpload = true,
  allowHtmlMode = true,
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<'visual' | 'preview' | 'html'>('visual');
  const [isUploading, setIsUploading] = useState(false);

  // Sync external value changes (e.g. switching tabs) without resetting cursor while typing
  useEffect(() => {
    if (mode === 'visual' && editorRef.current) {
      if (editorRef.current.innerHTML !== value) {
        editorRef.current.innerHTML = value || '';
      }
    }
  }, [value, mode]);

  const emitChange = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const execCmd = (command: string, commandValue?: string) => {
    if (mode !== 'visual') return;
    editorRef.current?.focus();
    document.execCommand(command, false, commandValue);
    emitChange();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      toast.error('Format berkas tidak didukung. Gunakan JPG, PNG, atau WebP.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Ukuran gambar maksimal 5MB.');
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('files', file);
      const res: any = await api.upload('/admin/media/upload', formData);
      if (res && res.length > 0) {
        const imageUrl = res[0].url;
        editorRef.current?.focus();
        const imgHtml = `<figure class="my-4"><img src="${imageUrl}" alt="${file.name.replace(/\.[^/.]+$/, '')}" class="w-full max-w-2xl rounded-2xl shadow-sm object-cover" /></figure><p><br/></p>`;
        document.execCommand('insertHTML', false, imgHtml);
        emitChange();
        toast.success('Gambar berhasil diunggah dan disisipkan ke halaman.');
      }
    } catch (err: any) {
      toast.error(err.message || 'Gagal mengunggah gambar.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const toolbarBtnClass =
    'p-2 rounded-lg text-gray-600 hover:text-forest-900 hover:bg-forest-50 transition-colors disabled:opacity-40';

  return (
    <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden focus-within:border-forest-700 transition-colors">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-50/90 border-b border-gray-200">
        {/* Formatting Controls */}
        <div className="flex flex-wrap items-center gap-0.5">
          <button
            type="button"
            onClick={() => execCmd('formatBlock', '<h2>')}
            disabled={mode !== 'visual'}
            title="Judul Besar (H2)"
            className={toolbarBtnClass}
          >
            <Heading2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => execCmd('formatBlock', '<h3>')}
            disabled={mode !== 'visual'}
            title="Sub Judul (H3)"
            className={toolbarBtnClass}
          >
            <Heading3 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => execCmd('formatBlock', '<p>')}
            disabled={mode !== 'visual'}
            title="Paragraf Normal"
            className={toolbarBtnClass}
          >
            <Pilcrow className="w-4 h-4" />
          </button>

          <div className="w-px h-5 bg-gray-200 mx-1" />

          <button
            type="button"
            onClick={() => execCmd('bold')}
            disabled={mode !== 'visual'}
            title="Tebal (Ctrl+B)"
            className={toolbarBtnClass}
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => execCmd('italic')}
            disabled={mode !== 'visual'}
            title="Miring (Ctrl+I)"
            className={toolbarBtnClass}
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => execCmd('underline')}
            disabled={mode !== 'visual'}
            title="Garis Bawah (Ctrl+U)"
            className={toolbarBtnClass}
          >
            <Underline className="w-4 h-4" />
          </button>

          <div className="w-px h-5 bg-gray-200 mx-1" />

          <button
            type="button"
            onClick={() => execCmd('insertUnorderedList')}
            disabled={mode !== 'visual'}
            title="Daftar Poin"
            className={toolbarBtnClass}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => execCmd('insertOrderedList')}
            disabled={mode !== 'visual'}
            title="Daftar Bernomor"
            className={toolbarBtnClass}
          >
            <ListOrdered className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => execCmd('formatBlock', '<blockquote>')}
            disabled={mode !== 'visual'}
            title="Kutipan"
            className={toolbarBtnClass}
          >
            <Quote className="w-4 h-4" />
          </button>

          {allowImageUpload && (
            <>
              <div className="w-px h-5 bg-gray-200 mx-1" />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={mode !== 'visual' || isUploading}
                title="Unggah & Sisipkan Gambar"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-forest-800 bg-forest-50 hover:bg-forest-100 transition-colors disabled:opacity-40"
              >
                {isUploading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <ImagePlus className="w-3.5 h-3.5" />
                )}
                <span>{isUploading ? 'Mengunggah...' : 'Sisipkan Gambar'}</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => execCmd('removeFormat')}
            disabled={mode !== 'visual'}
            title="Bersihkan Format Teks"
            className={toolbarBtnClass}
          >
            <RemoveFormatting className="w-4 h-4" />
          </button>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-gray-200">
          <button
            type="button"
            onClick={() => setMode('visual')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
              mode === 'visual' ? 'bg-forest-800 text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Visual
          </button>
          <button
            type="button"
            onClick={() => setMode('preview')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
              mode === 'preview' ? 'bg-forest-800 text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>Pratinjau</span>
          </button>
          {allowHtmlMode && (
            <button
              type="button"
              onClick={() => setMode('html')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                mode === 'html' ? 'bg-forest-800 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
              title="Khusus admin teknis"
            >
              <Code2 className="w-3 h-3" />
              <span>HTML</span>
            </button>
          )}
        </div>
      </div>

      {/* Editor Body */}
      {mode === 'visual' && (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={emitChange}
          data-placeholder={placeholder}
          style={{ minHeight }}
          className="p-5 text-sm text-gray-800 leading-relaxed focus:outline-none prose prose-sm max-w-none prose-headings:text-forest-900 prose-p:my-2 prose-ul:list-disc prose-ol:list-decimal prose-img:rounded-xl"
        />
      )}

      {mode === 'preview' && (
        <div
          style={{ minHeight }}
          className="p-6 bg-slate-50/50 prose prose-sm max-w-none text-gray-800 leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(value || '<p class="text-gray-400 italic">Belum ada konten.</p>'),
          }}
        />
      )}

      {mode === 'html' && (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={14}
          style={{ minHeight }}
          className="w-full p-4 font-mono text-xs text-gray-800 bg-slate-900/5 focus:outline-none leading-relaxed"
        />
      )}
    </div>
  );
};
