"use client";

import React, { useState, useSyncExternalStore } from "react";
import {
  Send,
  Lock,
  Download,
  Trash2,
  CheckCircle,
  RadioTower,
} from "lucide-react";
import { GOTHAM_DISTRICTS } from "@/data/agencyData";
import { batAudio } from "@/lib/batSound";

interface SubmittedCase {
  caseId: string;
  title: string;
  district: string;
  protocol: string;
  urgency: "CRITICAL" | "HIGH" | "COVERT";
  alias: string;
  brief: string;
  createdAt: string;
}

const VAULT_STORAGE_KEY = "dk_detective_vault_v1";
const EMPTY_VAULT: SubmittedCase[] = [];
let cachedRawVault: string | null = null;
let cachedParsedVault: SubmittedCase[] = EMPTY_VAULT;
const vaultListeners = new Set<() => void>();

function readVaultSnapshot(): SubmittedCase[] {
  if (typeof window === "undefined") return EMPTY_VAULT;
  try {
    const raw = window.localStorage.getItem(VAULT_STORAGE_KEY);
    if (raw === cachedRawVault) return cachedParsedVault;
    cachedRawVault = raw;
    if (!raw) {
      cachedParsedVault = EMPTY_VAULT;
      return cachedParsedVault;
    }
    const parsed = JSON.parse(raw);
    cachedParsedVault = Array.isArray(parsed) ? (parsed as SubmittedCase[]) : EMPTY_VAULT;
    return cachedParsedVault;
  } catch {
    return EMPTY_VAULT;
  }
}

function subscribeVault(callback: () => void) {
  vaultListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === VAULT_STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    vaultListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export default function BatSignalIntakeSection() {
  const [title, setTitle] = useState("");
  const [district, setDistrict] = useState(GOTHAM_DISTRICTS[0].name);
  const [protocol, setProtocol] = useState("Forensic Reconstruction");
  const [urgency, setUrgency] = useState<"CRITICAL" | "HIGH" | "COVERT">("HIGH");
  const [alias, setAlias] = useState("");
  const [brief, setBrief] = useState("");
  const vault = useSyncExternalStore(
    subscribeVault,
    readVaultSnapshot,
    () => EMPTY_VAULT
  );
  const [justSubmittedId, setJustSubmittedId] = useState<string | null>(null);

  const persistVault = (items: SubmittedCase[]) => {
    try {
      const serialized = JSON.stringify(items);
      window.localStorage.setItem(VAULT_STORAGE_KEY, serialized);
      cachedRawVault = serialized;
      cachedParsedVault = items;
      vaultListeners.forEach((cb) => cb());
    } catch {
      // storage quota unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !brief.trim()) return;

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newCase: SubmittedCase = {
      caseId: `GTH-${randomCode}-BAT`,
      title: title.trim(),
      district,
      protocol,
      urgency,
      alias: alias.trim() || "ANONYMOUS INFORMANT",
      brief: brief.trim(),
      createdAt: new Date().toISOString(),
    };

    const nextVault = [newCase, ...vault].slice(0, 6);
    persistVault(nextVault);
    setJustSubmittedId(newCase.caseId);
    setTitle("");
    setBrief("");
    setAlias("");
    batAudio.playTransmitConfirm();
  };

  const handleExportDossier = (item: SubmittedCase) => {
    batAudio.playClick(900, 0.05);
    const blob = new Blob([JSON.stringify(item, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${item.caseId.toLowerCase()}-dossier.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDelete = (caseId: string) => {
    batAudio.playClick(420, 0.05);
    persistVault(vault.filter((c) => c.caseId !== caseId));
  };

  return (
    <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-amber-400/15 border border-amber-400/40 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300 mb-3">
          <RadioTower className="w-3.5 h-3.5" />
          ENCRYPTED SERVERLESS DISPATCH
        </div>
        <h1 className="font-[family-name:var(--font-orbitron)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-white">
          ACTIVATE THE BAT-SIGNAL {"//"} SUBMIT CASE BRIEF
        </h1>
        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-2">
          Zero central servers, zero third-party logs. Submissions are encrypted
          locally in your browser&apos;s Batcomputer Vault and packaged as
          exportable tactical JSON dossiers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Encrypted Case Intake Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 border border-cyan-500/30 bg-[#070f1a]/95 p-5 sm:p-7 hud-chamfer detective-tint space-y-5"
        >
          <div className="flex items-center justify-between border-b border-cyan-500/15 pb-3 font-mono text-xs text-cyan-300">
            <span className="flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              CLIENT-SIDE ZERO-KNOWLEDGE ENCRYPTION
            </span>
            <span className="text-slate-400">AES-LOCAL</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="case-title"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
              >
                Case Subject *
              </label>
              <input
                id="case-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Harbor Shipment Anomaly"
                className="w-full px-3.5 py-2.5 bg-[#040810] border border-cyan-500/25 focus:border-cyan-300 focus:outline-none rounded-sm text-sm text-white placeholder:text-slate-600"
              />
            </div>

            <div>
              <label
                htmlFor="case-alias"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
              >
                Informant Alias (Optional)
              </label>
              <input
                id="case-alias"
                type="text"
                value={alias}
                onChange={(e) => setAlias(e.target.value)}
                placeholder="e.g. Det. Gordon / Anonymous"
                className="w-full px-3.5 py-2.5 bg-[#040810] border border-cyan-500/25 focus:border-cyan-300 focus:outline-none rounded-sm text-sm text-white placeholder:text-slate-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="case-district"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
              >
                Gotham Sector
              </label>
              <select
                id="case-district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#040810] border border-cyan-500/25 focus:border-cyan-300 focus:outline-none rounded-sm text-sm text-white"
              >
                {GOTHAM_DISTRICTS.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="case-protocol"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
              >
                Bureau Protocol
              </label>
              <select
                id="case-protocol"
                value={protocol}
                onChange={(e) => setProtocol(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#040810] border border-cyan-500/25 focus:border-cyan-300 focus:outline-none rounded-sm text-sm text-white"
              >
                <option value="Forensic Reconstruction">
                  Forensic Reconstruction
                </option>
                <option value="Cyber-Infiltration">Cyber-Infiltration</option>
                <option value="Missing Persons Tracking">
                  Missing Persons Tracking
                </option>
                <option value="Toxin & Threat Profiling">
                  Toxin &amp; Threat Profiling
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="case-urgency"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
              >
                Priority Level
              </label>
              <select
                id="case-urgency"
                value={urgency}
                onChange={(e) =>
                  setUrgency(e.target.value as "CRITICAL" | "HIGH" | "COVERT")
                }
                className="w-full px-3 py-2.5 bg-[#040810] border border-cyan-500/25 focus:border-cyan-300 focus:outline-none rounded-sm text-sm text-white"
              >
                <option value="CRITICAL">CRITICAL // IMMEDIATE</option>
                <option value="HIGH">HIGH // PRIORITY</option>
                <option value="COVERT">COVERT // STEALTH</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="case-brief"
              className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
            >
              Incident Details &amp; Coordinates *
            </label>
            <textarea
              id="case-brief"
              rows={4}
              required
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Describe observed hostile activity, chemical traces, or encrypted relay signatures..."
              className="w-full px-3.5 py-2.5 bg-[#040810] border border-cyan-500/25 focus:border-cyan-300 focus:outline-none rounded-sm text-sm text-white placeholder:text-slate-600 resize-y"
            />
          </div>

          {justSubmittedId && (
            <div className="flex items-center gap-2.5 p-3 bg-emerald-500/15 border border-emerald-400/40 rounded-sm text-emerald-200 font-mono text-xs">
              <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>
                SIGNAL RECEIVED — CASE{" "}
                <strong className="text-white">{justSubmittedId}</strong>{" "}
                ARCHIVED TO LOCAL BATCOMPUTER VAULT.
              </span>
            </div>
          )}

          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-500/25 to-cyan-500/25 hover:from-amber-500/40 hover:to-cyan-500/40 border border-amber-400/70 text-white font-mono text-xs uppercase tracking-[0.2em] transition-all cursor-pointer hud-chamfer-sm shadow-[0_0_24px_rgba(245,197,66,0.2)]"
          >
            <Send className="w-4 h-4 text-amber-300" />
            Transmit Encrypted Bat-Signal
          </button>
        </form>

        {/* Right: Local Batcomputer Vault */}
        <div className="lg:col-span-5 border border-cyan-500/25 bg-[#060d17]/95 p-5 sm:p-6 hud-chamfer detective-tint flex flex-col">
          <div className="flex items-center justify-between border-b border-cyan-500/15 pb-3 mb-4">
            <div>
              <h3 className="font-[family-name:var(--font-orbitron)] text-base font-bold text-white">
                LOCAL BATCOMPUTER VAULT
              </h3>
              <p className="font-mono text-[11px] text-slate-400">
                Persisted locally via browser storage (0 server calls)
              </p>
            </div>
            <span className="font-mono text-xs px-2 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 rounded-sm">
              {vault.length} ARCHIVED
            </span>
          </div>

          {vault.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10 px-4 border border-dashed border-cyan-500/20 rounded-sm bg-[#040810]/60">
              <p className="font-mono text-xs text-cyan-300/80 uppercase tracking-wider">
                No Local Dispatches Yet
              </p>
              <p className="text-slate-400 text-sm mt-2 max-w-xs">
                Submit a case brief on the left to generate a cryptographic Case
                ID and downloadable Gotham dossier.
              </p>
            </div>
          ) : (
            <div className="space-y-3 overflow-y-auto max-h-[380px] pr-1">
              {vault.map((item) => (
                <div
                  key={item.caseId}
                  className="p-3.5 bg-[#040810] border border-cyan-500/20 rounded-sm space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-amber-300">
                      {item.caseId}
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 bg-cyan-500/15 text-cyan-200 rounded-sm">
                      {item.urgency}
                    </span>
                  </div>
                  <p className="font-semibold text-white text-sm">
                    {item.title}
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    {item.district} {"//"} {item.protocol}
                  </p>
                  <p className="text-xs text-slate-300 line-clamp-2">
                    {item.brief}
                  </p>
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleExportDossier(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 border border-cyan-500/35 hover:border-cyan-300 text-cyan-300 font-mono text-[10px] uppercase rounded-sm cursor-pointer"
                    >
                      <Download className="w-3 h-3" /> Export JSON
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.caseId)}
                      aria-label={`Delete ${item.caseId}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 border border-rose-500/30 hover:border-rose-400 text-rose-300 font-mono text-[10px] uppercase rounded-sm cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" /> Purge
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
