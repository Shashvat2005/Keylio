"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties, FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight, Check, ChevronDown, Copy, Eye, EyeOff, Globe, ListFilter,
  KeyRound, LoaderCircle, LockKeyhole, ShieldCheck, SlidersHorizontal,
} from "lucide-react";
import { generatePassword, PASSWORD_CHARACTER_SETS } from "@/lib/password";
import type { Algorithm } from "@/lib/password";

const MIN_LENGTH = 6;
const MAX_LENGTH = 64;
const DEFAULT_LENGTH = 16;
const MATRIX_COLUMNS = 16;
const characterSlots = Array.from({ length: MAX_LENGTH }, (_, index) => index);

const characterOptions = [
  { key: "includeUppercase", sample: "A–Z", label: "Uppercase" },
  { key: "includeLowercase", sample: "a–z", label: "Lowercase" },
  { key: "includeNumbers", sample: "0–9", label: "Numbers" },
  { key: "includeSymbols", sample: "!@#", label: "Symbols" },
] as const;

type CharacterOption = (typeof characterOptions)[number]["key"];
type FieldError = { field: "master-secret" | "website" | "length" | "version" | "generation"; message: string };
type PasswordResult = { password: string; formatBits: number; generation: number };

// Until React can intercept submission, keep the form inactive.
const subscribeToHydration = () => () => {};

export default function PasswordGenerator() {
  const isHydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [length, setLength] = useState(String(DEFAULT_LENGTH));
  const [characters, setCharacters] = useState<Record<CharacterOption, boolean>>({
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
  });
  const [showSecret, setShowSecret] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [result, setResult] = useState<PasswordResult | null>(null);
  const [generating, setGenerating] = useState(false);
  const [fieldError, setFieldError] = useState<FieldError | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const generation = useRef(0);
  const copyRequest = useRef(0);
  const copyButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (result && window.matchMedia("(max-width: 45rem)").matches) {
      copyButton.current?.scrollIntoView({ block: "nearest" });
    }
  }, [result]);

  const characterSetCount = Object.values(characters).filter(Boolean).length;
  const hasCharacters = characterSetCount > 0;
  const sliderLength = length === "" ? DEFAULT_LENGTH : Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, Number(length)));
  const sliderProgress = (sliderLength - MIN_LENGTH) / (MAX_LENGTH - MIN_LENGTH) * 100;

  function clearResult() {
    copyRequest.current += 1;
    setCopyStatus("idle");
    setShowPassword(false);
    setResult(null);
  }

  function handleInput(event: FormEvent<HTMLFormElement>) {
    const target = event.target;
    if (fieldError && (fieldError.field === "generation" ||
        (target instanceof HTMLInputElement && fieldError.field === target.name))) {
      setFieldError(null);
    }
    clearResult();
  }

  async function handleGenerate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (generating || !hasCharacters) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const secret = String(formData.get("master-secret") ?? "").trim();
    const website = String(formData.get("website") ?? "").trim();
    const version = Number(formData.get("version"));
    const size = Number(length);
    const algorithm = formData.get("algorithm") as Algorithm;

    function reportError(field: FieldError["field"], message: string) {
      setFieldError({ field, message });
      const control = form.elements.namedItem(field);
      if (control instanceof HTMLInputElement) {
        const details = control.closest("details");
        if (details) details.open = true;
        control.focus();
      }
    }

    if (!secret) return reportError("master-secret", "Enter your master secret.");
    if (!website) return reportError("website", "Enter a website or domain.");
    if (!Number.isInteger(size) || size < MIN_LENGTH || size > MAX_LENGTH) {
      return reportError("length", `Enter a whole number from ${MIN_LENGTH} to ${MAX_LENGTH}.`);
    }
    if (!Number.isSafeInteger(version) || version < 1) {
      return reportError("version", "Enter a whole number of 1 or higher.");
    }

    clearResult();
    setFieldError(null);
    setGenerating(true);

    try {
      const password = await generatePassword(secret, website, version, size, algorithm, characters);
      const poolSizes = characterOptions
        .filter(({ key }) => characters[key])
        .map(({ key }) => PASSWORD_CHARACTER_SETS[key].length);
      const poolSize = poolSizes.reduce((sum, count) => sum + count, 0);
      const formatBits = Math.ceil(
        poolSizes.reduce((bits, count) => bits + Math.log2(count), 0) +
        (size - poolSizes.length) * Math.log2(poolSize)
      );
      setResult({ password, formatBits, generation: ++generation.current });
    } catch {
      setFieldError({ field: "generation", message: "Password generation failed. Please try again." });
    } finally {
      setGenerating(false);
    }
  }

  async function copyPassword() {
    if (!result) return;
    const request = ++copyRequest.current;
    try {
      await navigator.clipboard.writeText(result.password);
      if (copyRequest.current === request) setCopyStatus("copied");
    } catch {
      if (copyRequest.current === request) setCopyStatus("failed");
    }
  }

  const resultState = generating ? "generating" : result ? "ready" : "idle";
  const level = result ? (result.formatBits >= 80 ? 3 : result.formatBits >= 50 ? 2 : 1) : 0;
  const rating = ["", "Limited", "Good", "Strong"][level];

  return (
    <section id="generator" className="generator" aria-labelledby="generator-title">
      <form className="generator-form" onSubmit={handleGenerate} onChange={handleInput} noValidate>
        <div className="generator-heading">
          <h2 id="generator-title">Create a password</h2>
          <p>Use a long, unique passphrase.</p>
        </div>

        <fieldset className="generator-controls" disabled={!isHydrated || generating}>
          <legend className="sr-only">Password settings</legend>
          <div className="credential-grid">
            <div className="field">
              <label htmlFor="master-secret">Master secret</label>
              <div className="field-shell with-icons">
                <KeyRound size={17} className="field-icon" aria-hidden="true" />
                <input
                  id="master-secret" name="master-secret" type={showSecret ? "text" : "password"}
                  placeholder="Enter your secret" required autoComplete="off" autoCapitalize="off" spellCheck={false}
                  aria-invalid={fieldError?.field === "master-secret"}
                  aria-describedby={fieldError?.field === "master-secret" ? "master-secret-error master-secret-privacy" : "master-secret-privacy"}
                />
                <button type="button" className="icon-button" aria-label={showSecret ? "Hide master secret" : "Show master secret"}
                  onClick={() => setShowSecret(!showSecret)}>
                  {showSecret ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
                </button>
              </div>
              {fieldError?.field === "master-secret" && <p className="field-error" id="master-secret-error" role="alert">{fieldError.message}</p>}
            </div>
            <div className="field">
              <label htmlFor="website">Website</label>
              <div className="field-shell with-icons">
                <Globe size={17} className="field-icon" aria-hidden="true" />
                <input
                  id="website" name="website" type="text" inputMode="url" placeholder="e.g. example.com"
                  required autoComplete="off" autoCapitalize="off" spellCheck={false}
                  aria-invalid={fieldError?.field === "website"}
                  aria-describedby={fieldError?.field === "website" ? "website-error" : undefined}
                />
              </div>
              {fieldError?.field === "website" && <p className="field-error" id="website-error" role="alert">{fieldError.message}</p>}
            </div>
            <p className="field-hint secret-privacy" id="master-secret-privacy">
              Your secret stays in this browser. <Link href="/security">Learn about security</Link>
            </p>
          </div>

          <details className="password-format">
            <summary>
              <ListFilter size={17} aria-hidden="true" />
              <span>Password format</span>
              <span className="format-summary">{sliderLength} characters · {characterSetCount} {characterSetCount === 1 ? "set" : "sets"}</span>
              <ChevronDown className="advanced-chevron" size={16} aria-hidden="true" />
            </summary>
            <div className="length-setting">
              <div className="length-heading">
                <label htmlFor="length-slider">Password length</label>
                <input
                  className="length-value" id="length" name="length" type="number" inputMode="numeric"
                  aria-label="Password length in characters" min={MIN_LENGTH} max={MAX_LENGTH}
                  value={length} onChange={(event) => setLength(event.target.value)}
                  aria-invalid={fieldError?.field === "length"}
                  aria-describedby={fieldError?.field === "length" ? "length-error" : undefined}
                />
              </div>
              <input
                id="length-slider" className="length-slider" type="range" min={MIN_LENGTH} max={MAX_LENGTH}
                value={sliderLength} onChange={(event) => {
                  setLength(event.target.value);
                  if (fieldError?.field === "length") setFieldError(null);
                }}
                aria-valuetext={`${sliderLength} characters`}
                style={{ "--range-progress": `${sliderProgress}%` } as CSSProperties}
              />
              <div className="range-limits" aria-hidden="true"><span>{MIN_LENGTH}</span><span>{MAX_LENGTH}</span></div>
              {fieldError?.field === "length" && <p className="field-error" id="length-error" role="alert">{fieldError.message}</p>}
            </div>

            <fieldset className="character-setting">
              <legend>Include characters</legend>
              <div className="character-grid">
                {characterOptions.map(({ key, sample, label }) => (
                  <label key={key} className="character-option">
                    <input
                      type="checkbox" checked={characters[key]}
                      onChange={(event) => setCharacters({ ...characters, [key]: event.target.checked })}
                    />
                    <span className="character-check"><Check size={11} strokeWidth={3} aria-hidden="true" /></span>
                    <span>{label}</span>
                    <span className="character-sample" aria-hidden="true">{sample}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </details>
          {!hasCharacters && <p className="field-error" role="alert">Select at least one character set.</p>}

          <details className="advanced-settings">
            <summary>
              <SlidersHorizontal size={16} aria-hidden="true" />
              Advanced settings
              <ChevronDown className="advanced-chevron" size={16} aria-hidden="true" />
            </summary>
            <div className="credential-grid advanced-grid">
              <div className="field">
                <label htmlFor="version">Version</label>
                <div className="field-shell">
                  <input id="version" name="version" type="number" inputMode="numeric" min={1} defaultValue={1}
                    aria-invalid={fieldError?.field === "version"}
                    aria-describedby={fieldError?.field === "version" ? "version-hint version-error" : "version-hint"} />
                </div>
                <p className="field-hint" id="version-hint">Increase to rotate a password.</p>
                {fieldError?.field === "version" && <p className="field-error" id="version-error" role="alert">{fieldError.message}</p>}
              </div>
              <div className="field">
                <label htmlFor="algorithm">Algorithm</label>
                <div className="field-shell select-shell">
                  <select id="algorithm" name="algorithm" defaultValue="argon2id">
                    <option value="argon2id">Argon2id (recommended)</option>
                    <option value="sha256">SHA-256</option>
                    <option value="sha512">SHA-512</option>
                    <option value="pbkdf2">PBKDF2</option>
                  </select>
                  <ChevronDown size={15} aria-hidden="true" />
                </div>
              </div>
            </div>
          </details>
        </fieldset>

        {fieldError?.field === "generation" && <p className="field-error" role="alert">{fieldError.message}</p>}
        <button className="primary-button generate-button" type="submit" disabled={!isHydrated || generating || !hasCharacters}>
          {generating ? <LoaderCircle className="loading-icon" size={18} aria-hidden="true" /> : <KeyRound size={18} aria-hidden="true" />}
          {generating ? "Generating…" : "Generate password"}
          <ArrowRight className="generate-arrow" size={18} aria-hidden="true" />
        </button>
        <noscript><p className="field-error">Enable JavaScript to generate passwords in your browser.</p></noscript>
      </form>

      <section className="result-panel" aria-labelledby="result-title" data-state={resultState}>
        <div className="result-heading">
          <h2 id="result-title"><LockKeyhole size={20} aria-hidden="true" /> Your password</h2>
          <span className="result-state">
            {generating ? "Generating" : result ? "Ready" : "Waiting for input"}
          </span>
        </div>

        <div className="character-display" aria-hidden="true">
          <div
            key={result?.generation ?? "waiting"}
            className="character-matrix"
            style={{ "--matrix-columns": MATRIX_COLUMNS } as CSSProperties}
          >
            {characterSlots.map((index) => (
              <span
                key={index}
                data-filled={index < sliderLength ? "" : undefined}
                style={{ "--matrix-column": index % MATRIX_COLUMNS } as CSSProperties}
              />
            ))}
          </div>
          <span>{sliderLength} characters</span>
        </div>

        <div className="result-content">
          <div className="result-value">
            {result ? (
              <>
                <input aria-label="Generated password" type={showPassword ? "text" : "password"} value={result.password}
                  readOnly spellCheck={false} autoComplete="off" />
                <button className="icon-button" type="button" aria-label={showPassword ? "Hide generated password" : "Show generated password"}
                  onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </>
            ) : (
              <span className="result-placeholder">Password appears here</span>
            )}
          </div>

          {result ? (
            <div className="format-estimate">
              <div className="format-heading"><span>Format estimate</span><strong>{rating} · {result.formatBits} bits max</strong></div>
              <div className="format-meter" data-level={level} aria-hidden="true"><span /><span /><span /></div>
              <p>Based on character choices. Security also depends on your master secret.</p>
            </div>
          ) : null}

          <button ref={copyButton} className="copy-button" type="button" onClick={copyPassword} disabled={!result}>
            {copyStatus === "copied" ? <Check className="copy-check" size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copyStatus === "copied" ? "Copied" : "Copy password"}
          </button>
          <div className="sr-only" role="status">
            {generating ? "Generating password." : result ? (copyStatus === "copied" ? "Password copied." : "Password generated.") : ""}
          </div>
          {copyStatus === "failed" && <p className="copy-error" role="alert">Clipboard unavailable. Reveal the password to copy it manually.</p>}
        </div>

        <p className="result-privacy"><ShieldCheck size={17} aria-hidden="true" /> Generated locally in your browser</p>
      </section>
    </section>
  );
}
