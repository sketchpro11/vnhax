// pages/downloads.tsx  (or app/downloads/page.tsx)
// Single-file, self-contained Next.js React component
'use client'
import React from 'react'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { Download, ExternalLink, ArrowRight } from 'lucide-react'

/**
 * Self-contained header & footer so this is a single file implementation.
 * Requires Tailwind CSS in your project.
 */

const downloadItems = [
  // Left column (7)
  { id: 'vnhax-cmd', title: 'VN HAX CMD 4.0', icon: '⤴', desc: 'Command utilities and scripts', fileSize: '12.3 MB', version: 'v4.0', category: 'Tools', url: '/downloads/vnhax-cmd.zip' },
  { id: 'vnhax-imgui', title: 'VN HAX IMGUI 4.0', icon: '📦', desc: 'UI injector and overlays', fileSize: '9.1 MB', version: 'v4.0', category: 'Tools', url: '/downloads/vnhax-imgui.zip' },
  { id: 'setup-bypass', title: 'SETUP BYPASS', icon: '▶', desc: 'Installation bypass helper (video)', fileSize: '22.0 MB', version: 'v2.3', category: 'Helpers', url: '/downloads/setup-bypass.zip' },
  { id: 'gameloop-32', title: 'GAMELOOP 32 BIT', icon: '🎮', desc: '32-bit emulator version', fileSize: '360 MB', version: 'v7.3', category: 'Emulator', url: '/downloads/gameloop-32.zip' },
  { id: 'ultraviewer', title: 'ULTRA VIEWER V6.6', icon: '💻', desc: 'Remote desktop / support', fileSize: '11.2 MB', version: 'v6.6', category: 'Tools', url: '/downloads/ultraviewer.zip' },
  { id: 'revo-uninstaller', title: 'REVO UNINSTALLER', icon: '⚙️', desc: 'Deep uninstall utility', fileSize: '7.8 MB', version: 'v4.4', category: 'Utility', url: '/downloads/revo-uninstaller.zip' },
  { id: 'vnhax-bypass-tools', title: 'VN HAX BYPASS TOOLS', icon: '🔲', desc: 'All bypass toolset', fileSize: '54.6 MB', version: 'v3.2', category: 'Tools', url: '/downloads/vnhax-bypass-tools.zip' },
  // Right column (7)
  { id: 'vnhax-driver', title: 'VN HAX GAME DRIVER', icon: '🧩', desc: 'Low-level game driver', fileSize: '6.9 MB', version: 'v1.1', category: 'Drivers', url: '/downloads/vnhax-game-driver.zip' },
  { id: 'aio-runtime', title: 'AIO RUNTIME TOOLS', icon: '📦', desc: 'All runtimes (VC++ / .NET)', fileSize: '120 MB', version: 'v5.0', category: 'Tools', url: '/downloads/aio-runtime-tools.zip' },
  { id: 'device-spoofer', title: 'DEVICE SPOOFER TOOL', icon: '🔧', desc: 'Spoof hardware identifiers', fileSize: '48.2 MB', version: 'v2.7', category: 'Security', url: '/downloads/device-spoofer.zip' },
  { id: 'internet-socket-reset', title: 'INTERNET SOCKET RESET', icon: '📶', desc: 'Network socket reset helper', fileSize: '1.3 MB', version: 'v1.0', category: 'Network', url: '/downloads/internet-socket-reset.exe' },
  { id: 'pubg-versions', title: 'PUBG GAME VERSIONS', icon: '🎮', desc: 'PUBG optimized versions', fileSize: '1.2 GB', version: 'v2.9', category: 'Games', url: '/downloads/pubg-versions.zip' },
  { id: 'download-w10', title: 'DOWNLOAD WINDOWS 10', icon: '🪟', desc: 'Official Windows 10 ISO', fileSize: '4.8 GB', version: '22H2', category: 'OS', url: 'https://www.microsoft.com/software-download/windows10', external: true },
  { id: 'download-w11', title: 'DOWNLOAD WINDOWS 11', icon: '🪟', desc: 'Official Windows 11 ISO', fileSize: '5.1 GB', version: '23H2', category: 'OS', url: 'https://www.microsoft.com/software-download/windows11', external: true }
]

const leftItems = downloadItems.slice(0, 7)
const rightItems = downloadItems.slice(7, 14)

function SimpleHeader() {
  return (
    <header className="w-full fixed top-0 left-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center text-white font-bold">VN</div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-semibold text-gray-900 dark:text-white">VNHAX</h1>
            <p className="text-xs text-gray-500 dark:text-gray-300 -mt-1">Drivers & Tools</p>
          </div>
        </div>
        <nav className="flex items-center gap-3">
          <a className="text-sm text-gray-600 dark:text-gray-300 hover:underline" href="/">Home</a>
          <a className="text-sm text-gray-600 dark:text-gray-300 hover:underline" href="/downloads">Downloads</a>
        </nav>
      </div>
    </header>
  )
}

function SimpleFooter() {
  return (
    <footer className="mt-12 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} VNHAX • All downloads are provided as-is. Use responsibly.
      </div>
    </footer>
  )
}

/** CSS in JS block for the flip effect + small helpers.
 * Using Tailwind where possible; additional CSS below is minimal.
 */
const extraStyles = `
/* Flip card setup */
.flip-card { perspective: 1200px; }
.flip-inner {
  transition: transform 0.7s cubic-bezier(.2,.9,.3,1);
  transform-style: preserve-3d;
  position: relative;
}
.flip-front, .flip-back {
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transform-style: preserve-3d;
  position: absolute;
  inset: 0;
}
.flip-back { transform: rotateY(180deg); }
.group-hover .flip-inner { transform: rotateY(180deg); }

/* Center vertical line + orb */
.center-line {
  width: 3px;
  height: 100%;
  background: linear-gradient(to bottom, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: 0;
}
.center-orb {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%,-50%);
  width: 38px;
  height: 38px;
  border-radius: 9999px;
  background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.16), rgba(126,34,255,0.12), rgba(0,0,0,0));
  box-shadow: 0 6px 20px rgba(126,34,255,0.12);
  z-index: 5;
}
@media (max-width: 1024px) {
  .center-line { display: none; }
  .center-orb { display: none; }
}
`

export default function DownloadsPage(): JSX.Element {
  const handleDownload = (item: any, e?: React.MouseEvent) => {
    if (item.external) {
      window.open(item.url, '_blank', 'noopener,noreferrer')
      return
    }
    // Simulate download link behaviour - actual file paths should exist on your server
    const link = document.createElement('a')
    link.href = item.url
    // prefer preserving extension; fallback to zip
    if (!item.url.includes('.')) {
      link.download = `${item.title.toLowerCase().replace(/\s+/g, '-')}.zip`
    } else {
      link.download = ''
    }
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <>
      <Head>
        <title>Drivers and Tools — VNHAX Downloads</title>
        <meta name="description" content="Download drivers and tools for gaming. Fast, safe and optimized downloads." />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="canonical" href="https://vnhax.com/downloads" />
        <meta property="og:title" content="Drivers and Tools — VNHAX Downloads" />
        <meta property="og:description" content="Download drivers and tools for gaming. Fast, safe and optimized downloads." />
        <meta property="og:type" content="website" />
        <style>{extraStyles}</style>
        {/* Preconnect or preload if you have large assets or fonts (example): */}
        {/* <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin /> */}
      </Head>

      <div className="min-h-screen bg-[#050406] text-white relative overflow-x-hidden">
        <SimpleHeader />

        {/* Subtle background gradient / noise for depth (lightweight) */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#07060a] via-[#0b0b0d] to-[#020203]"></div>

        <main className="pt-28 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-3 bg-black/30 px-4 py-2 rounded-2xl border border-white/6">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                  <span className="font-semibold tracking-wide text-sm">DRIVERS AND TOOLS</span>
                </div>
                <h2 className="mt-6 text-4xl sm:text-5xl font-extrabold leading-tight">Drivers and Tools</h2>
                <p className="mt-3 text-gray-300 max-w-2xl mx-auto">Download official drivers, tools and optimized game versions. Fast servers • Tested • Lightweight UI.</p>
                <div className="mt-4 flex items-center justify-center gap-3">
                  <span className="text-sm text-gray-300 mr-2">Winrar Files Password:</span>
                  <div className="flex gap-2">
                    <div className="px-3 py-2 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white text-sm">1</div>
                    <div className="px-3 py-2 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white text-sm">2</div>
                    <div className="px-3 py-2 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white text-sm">3</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Grid container */}
            <div className="relative">
              {/* center vertical line + orb */}
              <div className="center-line" aria-hidden="true" />
              <div className="center-orb" aria-hidden="true" />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
                {/* Left column */}
                <div className="space-y-6">
                  {leftItems.map((it, idx) => (
                    <motion.div key={it.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.06 }} className="group flip-card">
                      <div className="relative">
                        <div className="flip-inner rounded-2xl shadow-lg bg-gradient-to-br from-[#5b3add] to-[#a16bff] p-1">
                          {/* outer frame for gradient border */}
                          <div className="relative rounded-2xl bg-[#0b0b0d] p-6">
                            {/* The inner faces */}
                            <div className="flip-front rounded-xl bg-gradient-to-br from-[#8a5cff] to-[#6f3aff] p-6">
                              <div className="flex items-start gap-4">
                                <div className="flex-shrink-0">
                                  <div className="w-14 h-14 rounded-lg bg-white/10 flex items-center justify-center text-2xl">{it.icon}</div>
                                </div>
                                <div className="flex-1">
                                  <h3 className="text-lg font-bold">{it.title}</h3>
                                  <p className="mt-1 text-sm text-white/80">{it.desc}</p>
                                  <div className="mt-4 flex items-center justify-between text-xs text-white/75">
                                    <div className="flex items-center gap-3">
                                      <span>{it.fileSize}</span>
                                      <span className="inline-block px-2 py-1 rounded-md bg-white/10">{it.category}</span>
                                    </div>
                                    <div className="text-xs">v{it.version}</div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="flip-back rounded-xl bg-[#0f0d12] p-6 flex flex-col justify-center items-start">
                              <div className="w-full">
                                <h4 className="font-semibold text-lg">{it.title}</h4>
                                <p className="mt-2 text-sm text-gray-300">{it.desc}</p>
                                <div className="mt-4 flex items-center justify-between gap-4">
                                  <div className="text-xs text-gray-400">{it.fileSize} • {it.category}</div>
                                  <div className="ml-auto">
                                    <button
                                      onClick={(e) => handleDownload(it, e)}
                                      className="inline-flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg font-semibold hover:scale-105 transform transition"
                                    >
                                      <Download size={16} /> Download
                                    </button>
                                  </div>
                                </div>
                                <div className="mt-3 text-xs text-gray-500">Version: {it.version}</div>
                              </div>
                            </div>

                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Right column */}
                <div className="space-y-6">
                  {rightItems.map((it, idx) => (
                    <motion.div key={it.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.06 }} className="group flip-card">
                      <div className="relative">
                        <div className="flip-inner rounded-2xl shadow-lg bg-gradient-to-br from-[#6b3aff] to-[#ff7bd6] p-1">
                          <div className="relative rounded-2xl bg-[#0b0b0d] p-6">
                            <div className="flip-front rounded-xl bg-gradient-to-br from-[#7b4bff] to-[#9b49ff] p-6">
                              <div className="flex items-start gap-4">
                                <div className="flex-shrink-0">
                                  <div className="w-14 h-14 rounded-lg bg-white/10 flex items-center justify-center text-2xl">{it.icon}</div>
                                </div>
                                <div className="flex-1">
                                  <h3 className="text-lg font-bold">{it.title}</h3>
                                  <p className="mt-1 text-sm text-white/80">{it.desc}</p>
                                  <div className="mt-4 flex items-center justify-between text-xs text-white/75">
                                    <div className="flex items-center gap-3">
                                      <span>{it.fileSize}</span>
                                      <span className="inline-block px-2 py-1 rounded-md bg-white/10">{it.category}</span>
                                    </div>
                                    <div className="text-xs">v{it.version}</div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="flip-back rounded-xl bg-[#0f0d12] p-6 flex flex-col justify-center items-start">
                              <div className="w-full">
                                <h4 className="font-semibold text-lg">{it.title}</h4>
                                <p className="mt-2 text-sm text-gray-300">{it.desc}</p>
                                <div className="mt-4 flex items-center justify-between gap-4">
                                  <div className="text-xs text-gray-400">{it.fileSize} • {it.category}</div>
                                  <div className="ml-auto">
                                    {it.external ? (
                                      <button onClick={() => window.open(it.url, '_blank')} className="inline-flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg font-semibold hover:scale-105 transform transition">
                                        <ExternalLink size={16} /> External
                                      </button>
                                    ) : (
                                      <button onClick={(e) => handleDownload(it, e)} className="inline-flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg font-semibold hover:scale-105 transform transition">
                                        <Download size={16} /> Download
                                      </button>
                                    )}
                                  </div>
                                </div>
                                <div className="mt-3 text-xs text-gray-500">Version: {it.version}</div>
                              </div>
                            </div>

                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Mobile: stack center orb below the grid for visual parity (optional) */}
            </div>

            {/* Trust indicators + ad placeholder */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white/5 rounded-2xl p-6 text-center">
                <div className="w-14 h-14 mx-auto rounded-lg bg-green-500/20 flex items-center justify-center">🛡️</div>
                <h4 className="font-semibold mt-3">100% Safe</h4>
                <p className="text-sm text-gray-300 mt-2">All files checked and tested</p>
              </div>
              <div className="bg-white/5 rounded-2xl p-6 text-center">
                <div className="w-14 h-14 mx-auto rounded-lg bg-blue-500/20 flex items-center justify-center">⚡</div>
                <h4 className="font-semibold mt-3">Fast Downloads</h4>
                <p className="text-sm text-gray-300 mt-2">CDN-backed servers</p>
              </div>
              <div className="bg-white/5 rounded-2xl p-6 text-center">
                <div className="w-14 h-14 mx-auto rounded-lg bg-purple-500/20 flex items-center justify-center">🆓</div>
                <h4 className="font-semibold mt-3">Completely Free</h4>
                <p className="text-sm text-gray-300 mt-2">No hidden fees</p>
              </div>
            </div>

            <div className="mt-8">
              <div className="bg-white/5 rounded-xl p-6 text-center text-sm text-gray-300">Advertisement placeholder • optimized for Google AdSense</div>
            </div>

            {/* Contact mini card */}
            <div className="mt-10 bg-white/3 rounded-2xl p-6">
              <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold">Need help?</h4>
                  <p className="text-sm text-gray-300 mt-2">Contact our support team for any issue with downloads.</p>
                  <div className="mt-4 text-sm space-y-1">
                    <div>Support: <strong className="text-gray-200">+92 335 5448505</strong></div>
                    <div>Email: <strong className="text-gray-200">support@vnhax.site</strong></div>
                  </div>
                </div>
                <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); alert('Message sent (demo)') }}>
                  <input className="w-full px-4 py-2 rounded-lg bg-black/30 border border-white/6" placeholder="Your name" />
                  <input className="w-full px-4 py-2 rounded-lg bg-black/30 border border-white/6" placeholder="Email" />
                  <textarea className="w-full px-4 py-2 rounded-lg bg-black/30 border border-white/6" rows={3} placeholder="Message" />
                  <button className="inline-flex items-center gap-2 bg-purple-500 px-4 py-2 rounded-lg font-semibold">
                    Send <ArrowRight size={16} />
                  </button>
                </form>
              </div>
            </div>

            <SimpleFooter />
          </div>
        </main>
      </div>
    </>
  )
}
