'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FiHome, FiAlertTriangle } from 'react-icons/fi'

export default function NotFound() {
    return (
        <main className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#f1f3f8] text-slate-900">
            {/* Background visual effects */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-300/[0.04] blur-[120px] rounded-full" />
                <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-violet-500/[0.025] blur-[100px] rounded-full" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="mb-8 relative inline-block"
                    >
                        <h1 className="text-[10rem] md:text-[15rem] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-slate-400/40 to-transparent select-none">
                            404
                        </h1>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full"
                        >
                            <div className="flex justify-center mb-6">
                                <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-xl">
                                    <FiAlertTriangle className="text-[#153a59] text-5xl md:text-7xl" />
                                </div>
                            </div>
                            <p className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                                Page not found
                            </p>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-8"
                    >
                        <p className="text-slate-500 text-lg md:text-xl max-w-lg mx-auto leading-relaxed">
                            This page isn’t here. Head back to the portfolio or send Silas a message.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                            <Link
                                href="/"
                                className="w-full sm:w-auto px-8 py-4 border border-cyan-300 bg-cyan-300 text-black font-semibold text-sm transition-all hover:bg-white flex items-center justify-center gap-3"
                            >
                                <FiHome size={20} />
                                Back to Homepage
                            </Link>

                            <Link
                                href="/contact"
                                className="w-full sm:w-auto px-8 py-4 border border-slate-300 bg-white text-slate-800 text-sm hover:border-slate-400 transition-all flex items-center justify-center gap-3"
                            >
                                Contact Silas
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="mt-20 border-t border-slate-200 pt-12"
                    >
                        <div className="font-black text-xl tracking-tighter text-slate-400">
                            SILAS<span className="text-[#153a59]">.</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    )
}