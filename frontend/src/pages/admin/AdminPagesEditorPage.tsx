import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import DOMPurify from 'dompurify';
import { api } from '../../lib/api';
import { StaticPage } from '../../types';
import { Save, Loader2, Eye, Edit3, UserCheck } from 'lucide-react';
import { toast } from '../../stores/toastStore';
import { ImageUploadInput } from '../../components/ui/ImageUploadInput';
import { RichTextEditor } from '../../components/ui/RichTextEditor';

interface SambutanFormState {
  photoUrl: string;
  principalName: string;
  principalRole: string;
  motto: string;
  greeting: string;
  bodyHtml: string;
  schoolName: string;
  tagline: string;
  closingGreeting: string;
}

const DEFAULT_SAMBUTAN: SambutanFormState = {
  photoUrl: '/images/kepsek.webp',
  principalName: 'Deni Anggara, S.T.',
  principalRole: 'Kepala SMK Negeri 1 Pakuan Ratu',
  motto: 'BERAKHLAK! CERDAS! KOMPETITIF! Menempa Karakter, Mengasah Kompetensi, Membangun Generasi Masa Depan.',
  greeting: 'Assalamu’alaikum Warahmatullahi Wabarakatuh, Salam sejahtera bagi kita semua.',
  bodyHtml: '',
  schoolName: 'SMK NEGERI 1 PAKUAN RATU',
  tagline: 'BERAKHLAK! CERDAS! KOMPETITIF!',
  closingGreeting: 'Wassalamu’alaikum Warahmatullahi Wabarakatuh.',
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function parseSambutanHtml(html: string): SambutanFormState {
  if (!html || typeof window === 'undefined') return { ...DEFAULT_SAMBUTAN };

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const children = Array.from(doc.body.children);

    let photoUrl = DEFAULT_SAMBUTAN.photoUrl;
    let principalName = DEFAULT_SAMBUTAN.principalName;
    let principalRole = DEFAULT_SAMBUTAN.principalRole;
    let motto = DEFAULT_SAMBUTAN.motto;
    let greeting = DEFAULT_SAMBUTAN.greeting;
    let schoolName = DEFAULT_SAMBUTAN.schoolName;
    let tagline = DEFAULT_SAMBUTAN.tagline;
    let closingGreeting = DEFAULT_SAMBUTAN.closingGreeting;

    const bodyNodes: Element[] = [];

    children.forEach((el, idx) => {
      // 1. Header card with principal photo
      if (idx === 0 && el.tagName === 'DIV' && el.querySelector('img')) {
        const img = el.querySelector('img');
        if (img?.getAttribute('src')) photoUrl = img.getAttribute('src')!;
        const h3 = el.querySelector('h3');
        if (h3?.textContent?.trim()) principalName = h3.textContent.trim();
        const ps = el.querySelectorAll('p');
        if (ps[0]?.textContent?.trim()) principalRole = ps[0].textContent.trim();
        if (ps[1]?.textContent?.trim()) {
          motto = ps[1].textContent.trim().replace(/^["“]|["”]$/g, '');
        }
        return;
      }

      // 2. Signature block at the bottom
      if (el.tagName === 'DIV' && el.className.includes('border-t')) {
        const ps = el.querySelectorAll('p');
        if (ps[0]?.textContent?.trim()) schoolName = ps[0].textContent.trim();
        if (ps[1]?.textContent?.trim()) tagline = ps[1].textContent.trim();
        return;
      }

      // 3. Closing greeting (last <p> with <em> containing Wassalamu)
      if (
        idx === children.length - 1 &&
        el.tagName === 'P' &&
        el.textContent?.toLowerCase().includes('wassalamu')
      ) {
        closingGreeting = el.textContent.trim();
        return;
      }

      // 4. Opening greeting (first <p> after header card containing Assalamu)
      if (
        bodyNodes.length === 0 &&
        el.tagName === 'P' &&
        el.textContent?.toLowerCase().includes('assalamu')
      ) {
        greeting = el.textContent.trim();
        return;
      }

      bodyNodes.push(el);
    });

    const bodyHtml = bodyNodes.map((n) => n.outerHTML).join('\n');

    return {
      photoUrl,
      principalName,
      principalRole,
      motto,
      greeting,
      bodyHtml,
      schoolName,
      tagline,
      closingGreeting,
    };
  } catch {
    return { ...DEFAULT_SAMBUTAN, bodyHtml: html };
  }
}

function buildSambutanHtml(form: SambutanFormState): string {
  const safePhoto = escapeHtml(form.photoUrl.trim() || '/images/kepsek.webp');
  const safeName = escapeHtml(form.principalName.trim());
  const safeRole = escapeHtml(form.principalRole.trim());
  const safeMotto = escapeHtml(form.motto.trim());
  const safeGreeting = escapeHtml(form.greeting.trim());
  const safeSchool = escapeHtml(form.schoolName.trim());
  const safeTagline = escapeHtml(form.tagline.trim());
  const safeClosing = escapeHtml(form.closingGreeting.trim());

  return `
<div class="flex flex-col md:flex-row gap-6 items-start mb-6 p-4 rounded-2xl bg-forest-50/60 border border-forest-100">
  <img src="${safePhoto}" alt="${safeName} - ${safeRole}" class="w-44 h-56 rounded-xl object-cover shadow-sm flex-shrink-0" />
  <div class="space-y-1">
    <h3 class="text-lg font-bold text-gray-900">${safeName}</h3>
    <p class="text-xs font-semibold text-emerald-800">${safeRole}</p>
    ${safeMotto ? `<p class="text-xs text-gray-600 italic pt-2">"${safeMotto}"</p>` : ''}
  </div>
</div>
${safeGreeting ? `<p><em>${safeGreeting}</em></p>` : ''}
${form.bodyHtml.trim()}
<div class="mt-8 pt-4 border-t border-forest-100">
  <p class="font-bold text-forest-900 mb-0">${safeSchool}</p>
  <p class="font-semibold text-emerald-800 text-sm">${safeTagline}</p>
  ${safeMotto ? `<p class="text-xs text-gray-500 italic mb-4">${safeMotto}</p>` : ''}
  <p class="text-xs text-gray-700">${safeRole},</p>
  <p class="font-bold text-forest-900 text-base mt-2">${safeName.toUpperCase()}</p>
</div>
${safeClosing ? `<p><em>${safeClosing}</em></p>` : ''}
`.trim();
}

export const AdminPagesEditorPage: React.FC = () => {
  const [selectedSlug, setSelectedSlug] = useState('sambutan-kepala-sekolah');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [sambutanForm, setSambutanForm] = useState<SambutanFormState>(DEFAULT_SAMBUTAN);
  const [sambutanPreview, setSambutanPreview] = useState(false);

  const queryClient = useQueryClient();

  const { data: pages, isLoading } = useQuery<StaticPage[]>({
    queryKey: ['adminPagesList'],
    queryFn: () => api.get('/admin/pages'),
  });

  const currentPage = pages?.find((p) => p.slug === selectedSlug);
  const isSambutan = selectedSlug === 'sambutan-kepala-sekolah';

  React.useEffect(() => {
    if (currentPage) {
      setTitle(currentPage.title);
      setContent(currentPage.content);
      if (currentPage.slug === 'sambutan-kepala-sekolah') {
        setSambutanForm(parseSambutanHtml(currentPage.content));
        setSambutanPreview(false);
      }
    }
  }, [currentPage, selectedSlug]);

  const generatedSambutanHtml = useMemo(
    () => buildSambutanHtml(sambutanForm),
    [sambutanForm]
  );

  const saveMutation = useMutation({
    mutationFn: (finalContent: string) => {
      if (!currentPage) throw new Error('Halaman tidak ditemukan');
      return api.patch(`/admin/pages/${currentPage.id}`, { title, content: finalContent });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminPagesList'] });
      queryClient.invalidateQueries({ queryKey: ['publicPage', selectedSlug] });
      toast.success(`Konten halaman ${title} berhasil diperbarui.`);
    },
    onError: (err: any) => {
      toast.error(err.message || 'Gagal memperbarui halaman.');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Judul halaman tidak boleh kosong.');
      return;
    }

    if (isSambutan) {
      if (!sambutanForm.principalName.trim() || !sambutanForm.bodyHtml.trim()) {
        toast.error('Nama Kepala Sekolah dan isi sambutan wajib diisi.');
        return;
      }
      saveMutation.mutate(generatedSambutanHtml);
    } else {
      if (!content.trim()) {
        toast.error('Isi halaman tidak boleh kosong.');
        return;
      }
      saveMutation.mutate(content);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-forest-800">
        <Loader2 className="w-8 h-8 animate-spin text-forest-600" />
        <p className="text-xs font-medium text-gray-500 mt-3">Memuat halaman statis...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Editor Halaman Profil Sekolah</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Perbarui konten sambutan, sejarah, visi misi, dan struktur organisasi secara visual tanpa perlu menulis kode HTML.
        </p>
      </div>

      {/* Page Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {[
          { slug: 'sambutan-kepala-sekolah', label: 'Sambutan Kepala Sekolah' },
          { slug: 'sejarah', label: 'Sejarah Sekolah' },
          { slug: 'visi-misi', label: 'Visi & Misi' },
          { slug: 'struktur-organisasi', label: 'Struktur Organisasi' },
        ].map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => setSelectedSlug(item.slug)}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedSlug === item.slug
                ? 'bg-forest-800 text-white shadow-xs'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-slate-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Editor Form */}
      <form onSubmit={handleSubmit} className="p-6 md:p-8 rounded-3xl bg-white border border-gray-100 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
          <div>
            <span className="text-[10px] font-bold text-emerald-700 uppercase">
              Slug: /profil/{selectedSlug}
            </span>
            <h3 className="text-base font-bold text-gray-900 mt-0.5">
              {isSambutan ? 'Form Sambutan Kepala Sekolah' : 'Editor Visual Halaman'}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {isSambutan && (
              <button
                type="button"
                onClick={() => setSambutanPreview((v) => !v)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 bg-white hover:bg-slate-50 text-gray-700 text-xs font-semibold transition-all"
              >
                {sambutanPreview ? <Edit3 className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{sambutanPreview ? 'Kembali Edit' : 'Pratinjau'}</span>
              </button>
            )}
            <button
              type="submit"
              disabled={saveMutation.isPending}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold shadow-xs transition-all disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saveMutation.isPending ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
            </button>
          </div>
        </div>

        {/* Judul Halaman */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Judul Halaman *</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-forest-700 font-bold"
          />
        </div>

        {/* Mode 1: Form Terstruktur untuk Sambutan Kepala Sekolah */}
        {isSambutan ? (
          sambutanPreview ? (
            <div className="p-6 rounded-2xl bg-slate-50/70 border border-gray-200">
              <p className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider mb-4">
                Pratinjau Tampilan Publik
              </p>
              <div
                className="prose prose-sm max-w-none text-gray-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(generatedSambutanHtml) }}
              />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Profil Kepala Sekolah */}
              <div className="p-5 rounded-2xl bg-forest-50/40 border border-forest-100 space-y-4">
                <div className="flex items-center gap-2 text-forest-900">
                  <UserCheck className="w-4 h-4 text-emerald-700" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">Profil Kepala Sekolah</h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                  <div>
                    <ImageUploadInput
                      label="Foto Kepala Sekolah"
                      value={sambutanForm.photoUrl}
                      onChange={(url) => setSambutanForm((prev) => ({ ...prev, photoUrl: url }))}
                      aspectRatio="square"
                      helperText="Unggah foto resmi (JPG/PNG/WebP maks. 5MB)."
                    />
                  </div>

                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Nama Lengkap & Gelar *
                      </label>
                      <input
                        type="text"
                        required
                        value={sambutanForm.principalName}
                        onChange={(e) =>
                          setSambutanForm((prev) => ({ ...prev, principalName: e.target.value }))
                        }
                        placeholder="Contoh: Deni Anggara, S.T."
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-xs text-gray-900 focus:outline-none focus:border-forest-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Jabatan *</label>
                      <input
                        type="text"
                        required
                        value={sambutanForm.principalRole}
                        onChange={(e) =>
                          setSambutanForm((prev) => ({ ...prev, principalRole: e.target.value }))
                        }
                        placeholder="Contoh: Kepala SMK Negeri 1 Pakuan Ratu"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-xs text-gray-900 focus:outline-none focus:border-forest-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Motto / Kutipan Singkat
                      </label>
                      <textarea
                        rows={2}
                        value={sambutanForm.motto}
                        onChange={(e) =>
                          setSambutanForm((prev) => ({ ...prev, motto: e.target.value }))
                        }
                        placeholder="Tuliskan motto atau kutipan inspiratif..."
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-xs text-gray-900 focus:outline-none focus:border-forest-700"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Salam Pembuka */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Salam Pembuka</label>
                <input
                  type="text"
                  value={sambutanForm.greeting}
                  onChange={(e) =>
                    setSambutanForm((prev) => ({ ...prev, greeting: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-forest-700 italic"
                />
              </div>

              {/* Isi Sambutan (Visual Editor) */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Isi Teks Sambutan *
                </label>
                <RichTextEditor
                  value={sambutanForm.bodyHtml}
                  onChange={(html) => setSambutanForm((prev) => ({ ...prev, bodyHtml: html }))}
                  placeholder="Tulis paragraf sambutan kepala sekolah di sini..."
                  minHeight="280px"
                  allowImageUpload={false}
                  allowHtmlMode={false}
                />
              </div>

              {/* Penutup & Tanda Tangan */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Nama Sekolah (di Tanda Tangan)
                  </label>
                  <input
                    type="text"
                    value={sambutanForm.schoolName}
                    onChange={(e) =>
                      setSambutanForm((prev) => ({ ...prev, schoolName: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-forest-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Slogan / Tagline Sekolah
                  </label>
                  <input
                    type="text"
                    value={sambutanForm.tagline}
                    onChange={(e) =>
                      setSambutanForm((prev) => ({ ...prev, tagline: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-forest-700"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Salam Penutup</label>
                  <input
                    type="text"
                    value={sambutanForm.closingGreeting}
                    onChange={(e) =>
                      setSambutanForm((prev) => ({ ...prev, closingGreeting: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-forest-700 italic"
                  />
                </div>
              </div>
            </div>
          )
        ) : (
          /* Mode 2: Visual WYSIWYG Editor untuk Sejarah, Visi Misi, Struktur Organisasi */
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Isi Konten Halaman *
            </label>
            <RichTextEditor
              value={content}
              onChange={setContent}
              placeholder="Ketik isi halaman di sini atau klik Sisipkan Gambar untuk menambahkan foto..."
              minHeight="360px"
              allowImageUpload={true}
              allowHtmlMode={true}
            />
          </div>
        )}
      </form>
    </div>
  );
};
