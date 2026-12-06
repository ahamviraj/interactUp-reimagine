"use client";

import React, { useState } from "react";
import { CheckCircle2, Search, XCircle } from "lucide-react";
import { CERTIFICATE_RECORDS } from "@/data/interactup";
import { verifyCertificate, type CertificateRecord } from "@/lib/interactup-logic";

export default function VerifyCertificatePage() {
  const [query, setQuery] = useState("IU-2026-001");
  const [result, setResult] = useState<CertificateRecord | null>(() =>
    verifyCertificate(CERTIFICATE_RECORDS, "IU-2026-001")
  );
  const [searched, setSearched] = useState(true);

  const handleLookup = (id: string) => {
    setQuery(id);
    setResult(verifyCertificate(CERTIFICATE_RECORDS, id));
    setSearched(true);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <span className="rounded border-2 border-[var(--ink)] bg-[var(--emerald)] px-2.5 py-0.5 text-xs font-extrabold uppercase text-slate-950">
          CREDENTIALS • VERIFICATION
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
          Verify Certificate
        </h1>
        <p className="mt-2 text-sm font-medium text-[var(--muted)] sm:text-base">
          Verify InteractUp participation, Speak Booth rank milestones, and Delhi University Immersion certificates.
        </p>
      </div>

      <section className="swiss-card rounded-2xl p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLookup(query);
          }}
          className="flex flex-wrap gap-2.5"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Certificate ID (e.g. IU-2026-001)"
            className="min-w-0 flex-1 rounded-md border-2 border-[var(--ink)] bg-[var(--bg)] px-4 py-2.5 text-sm font-bold uppercase outline-none"
          />
          <button
            type="submit"
            className="swiss-btn inline-flex items-center gap-2 rounded-md bg-[var(--purple)] px-5 py-2.5 text-sm font-bold text-white"
          >
            <Search className="h-4 w-4" /> Verify
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-[var(--muted)]">Sample IDs:</span>
          {CERTIFICATE_RECORDS.map((rec) => (
            <button
              key={rec.id}
              type="button"
              onClick={() => handleLookup(rec.id)}
              className="rounded border border-[var(--ink)] bg-[var(--panel-alt)] px-2.5 py-1 font-bold hover:bg-[var(--emerald)] hover:text-slate-950"
            >
              {rec.id}
            </button>
          ))}
        </div>

        {searched && (
          <div className="mt-6 rounded-xl border-2 border-[var(--ink)] bg-[var(--panel-alt)] p-5">
            {result ? (
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[var(--emerald)]" />
                <div>
                  <div className="text-xs font-extrabold uppercase text-[var(--emerald)]">
                    VERIFIED CREDENTIAL • {result.id}
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-extrabold">{result.holder}</h2>
                  <p className="mt-1 text-sm font-bold">{result.program}</p>
                  <p className="mt-1 text-xs font-medium text-[var(--muted)]">
                    Issued: {result.issued} • {result.chapter}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 text-sm font-bold text-[var(--orange)]">
                <XCircle className="h-5 w-5 shrink-0" />
                <span>No certificate found for &ldquo;{query}&rdquo;. Try one of the sample IDs above.</span>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
