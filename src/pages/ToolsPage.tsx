import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  ShoppingCart,
  Sparkles,
  Wrench
} from 'lucide-react';
import { CUSTOM_APPS, WHATSAPP_NUMBER } from '../constants';
import { YouTubeTools } from '../components/YouTubeTools';

interface ToolsPageProps {
  onBack: () => void;
}

export const ToolsPage: React.FC<ToolsPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-dark-bg pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-brand transition-colors mb-8 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-brand/10 text-brand px-4 py-2 rounded-full text-sm font-bold mb-6 border border-brand/20">
            <Sparkles size={16} />
            <span>Premium Software & Tools</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold text-white mb-6">
            Eksplorasi <span className="text-brand">Tools</span> Kreatif Kami
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
            Kumpulan aplikasi premium yang kami kembangkan khusus untuk membantu produktivitas konten kreator seperti Anda.
          </p>
        </div>

        {/* Custom Apps Section */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center text-white">
              <ShoppingCart size={20} />
            </div>
            <h2 className="text-3xl font-bold text-white">Aplikasi Premium</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CUSTOM_APPS.map((app, index) => (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-dark-card rounded-[2rem] border border-white/5 hover:border-brand/40 transition-all group overflow-hidden flex flex-col"
              >
                {/* App Image */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={app.image}
                    alt={app.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent opacity-60" />
                </div>

                <div className="p-8 pt-6">
                  <div className="w-14 h-14 bg-brand/10 rounded-2xl flex items-center justify-center text-brand mb-6 group-hover:bg-brand group-hover:text-white transition-colors">
                    <app.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{app.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                    {app.description}
                  </p>
                  <div className="mb-6">
                    <p className="text-xs text-slate-500 font-semibold uppercase mb-1">Harga Lisensi</p>
                    <p className="text-2xl font-extrabold text-brand">{app.price}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {app.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-400">
                        <CheckCircle2 size={16} className="text-brand shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=Halo Arus Store, saya tertarik membeli aplikasi ${app.title}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 rounded-xl bg-brand text-white font-bold hover:bg-brand-dark transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-brand/20"
                  >
                    Beli Sekarang
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SEO Tools Section */}
        <div className="pt-24 border-t border-white/5">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-brand/20 rounded-xl flex items-center justify-center text-brand">
              <Wrench size={20} />
            </div>
            <h2 className="text-3xl font-bold text-white">YouTube SEO Tools (Gratis)</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-slate-400 text-lg mb-8">
                Gunakan tools optimasi gratis kami untuk membantu metadata video Anda agar lebih mudah ditemukan di hasil pencarian YouTube.
              </p>
              <div className="space-y-6">
                {[
                  { title: 'Optimasi Judul', desc: 'Generate judul yang memancing klik.' },
                  { title: 'Riset Kata Kunci', desc: 'Temukan apa yang dicari penonton Anda.' },
                  { title: 'Metadata Lengkap', desc: 'Tag dan deskripsi yang SEO friendly.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center text-brand shrink-0">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{item.title}</h4>
                      <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <YouTubeTools />
          </div>
        </div>
      </div>
    </div>
  );
};
