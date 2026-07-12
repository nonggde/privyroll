"use client";

import { useMemo, useState } from "react";
import { Check, ChevronRight, EyeOff, FileKey, LockKeyhole, Plus, Send, ShieldCheck, Trash2, WalletCards } from "lucide-react";
import styles from "./page.module.css";

type Recipient = { id: number; alias: string; address: string; amount: string };
type Stage = "draft" | "sealed" | "settled";

const initialRecipients: Recipient[] = [
  { id: 1, alias: "Core contributor", address: "0x71C...9B20", amount: "2,400" },
  { id: 2, alias: "Protocol engineer", address: "0xA84...32F1", amount: "3,850" },
  { id: 3, alias: "Community lead", address: "0x1F2...08DE", amount: "1,750" },
];

export default function Home() {
  const [recipients, setRecipients] = useState(initialRecipients);
  const [stage, setStage] = useState<Stage>("draft");
  const [busy, setBusy] = useState(false);
  const total = useMemo(() => recipients.reduce((sum, item) => sum + Number(item.amount.replaceAll(",", "") || 0), 0), [recipients]);

  function update(id: number, field: keyof Recipient, value: string) {
    setRecipients((items) => items.map((item) => item.id === id ? { ...item, [field]: value } : item));
    setStage("draft");
  }

  function addRecipient() {
    setRecipients((items) => [...items, { id: Date.now(), alias: "New contributor", address: "", amount: "0" }]);
    setStage("draft");
  }

  async function advance() {
    setBusy(true);
    await new Promise((resolve) => setTimeout(resolve, 850));
    setStage((current) => current === "draft" ? "sealed" : "settled");
    setBusy(false);
  }

  return (
    <main className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.brand}><span className={styles.brandMark}><EyeOff size={17}/></span><span>PrivyRoll</span></div>
        <div className={styles.network}><span/>ETH Sepolia</div>
        <button className={styles.wallet}><WalletCards size={16}/>0x8D4...A91C</button>
      </header>

      <section className={styles.titleRow}>
        <div><p className={styles.eyebrow}>CONFIDENTIAL PAYROLL / JULY 2026</p><h1>Seal the payroll.<br/>Prove the settlement.</h1></div>
        <p className={styles.intro}>Contributor identities and payment amounts stay encrypted through Nox. The treasury publishes one verifiable settlement without exposing who earned what.</p>
      </section>

      <nav className={styles.steps} aria-label="Settlement progress">
        {[["01","Compose"],["02","Encrypt"],["03","Settle"]].map(([number,label], index) => {
          const active = index === (stage === "draft" ? 0 : stage === "sealed" ? 1 : 2);
          const complete = index < (stage === "draft" ? 0 : stage === "sealed" ? 1 : 2);
          return <div className={`${styles.step} ${active ? styles.activeStep : ""}`} key={label}><span>{complete ? <Check size={14}/> : number}</span><b>{label}</b>{index < 2 && <ChevronRight size={15}/>}</div>;
        })}
      </nav>

      <div className={styles.workspace}>
        <section className={styles.ledger}>
          <div className={styles.sectionHead}><div><p className={styles.kicker}>PAYMENT MANIFEST</p><h2>{recipients.length} private transfers</h2></div><button className={styles.iconButton} onClick={addRecipient} title="Add recipient"><Plus size={18}/></button></div>
          <div className={styles.tableHead}><span>RECIPIENT</span><span>WALLET</span><span>USDC</span><span/></div>
          {recipients.map((item, index) => <div className={styles.row} key={item.id}>
            <div className={styles.identity}><span>{String(index + 1).padStart(2,"0")}</span><input aria-label={`Recipient ${index + 1} alias`} value={item.alias} onChange={(event) => update(item.id,"alias",event.target.value)}/></div>
            <input aria-label={`Recipient ${index + 1} wallet`} placeholder="0x..." value={item.address} onChange={(event) => update(item.id,"address",event.target.value)}/>
            <div className={styles.amount}><span>$</span><input aria-label={`Recipient ${index + 1} amount`} inputMode="decimal" value={item.amount} onChange={(event) => update(item.id,"amount",event.target.value.replace(/[^0-9,.]/g,""))}/></div>
            <button className={styles.deleteButton} onClick={() => setRecipients((items) => items.filter(({id}) => id !== item.id))} title="Remove recipient"><Trash2 size={16}/></button>
          </div>)}
          <div className={styles.total}><span>TOTAL COMMITMENT</span><strong>${total.toLocaleString()} <small>USDC</small></strong></div>
        </section>

        <aside className={styles.control}>
          <p className={styles.kicker}>PRIVACY CONTROL</p>
          <div className={styles.envelope} data-stage={stage}><LockKeyhole size={34}/><div/><div/><span>{stage === "draft" ? "UNSEALED" : stage === "sealed" ? "ENCRYPTED" : "VERIFIED"}</span></div>
          <div className={styles.policy}><div><ShieldCheck size={18}/><span><b>Recipient privacy</b><small>Addresses encrypted</small></span></div><div><FileKey size={18}/><span><b>Amount privacy</b><small>Values encrypted</small></span></div><div><LockKeyhole size={18}/><span><b>Authorized reveal</b><small>Treasury multisig only</small></span></div></div>
          <div className={styles.proof}><span>MANIFEST COMMITMENT</span><code>{stage === "draft" ? "Pending encryption" : "0xf3a8...7c19"}</code></div>
          <button className={styles.primary} onClick={advance} disabled={busy || stage === "settled" || recipients.some((item) => !item.address || Number(item.amount.replaceAll(",","")) <= 0)}>{busy ? "Processing..." : stage === "draft" ? <><LockKeyhole size={17}/>Seal with Nox</> : stage === "sealed" ? <><Send size={17}/>Settle on Sepolia</> : <><Check size={17}/>Settlement verified</>}</button>
          {recipients.some((item) => !item.address) && <p className={styles.error}>Complete every wallet address to continue.</p>}
        </aside>
      </div>

      <footer className={styles.audit}><span>NOX CONFIDENTIAL COMPUTE</span><span>Batch PR-0726</span><span>Policy v1.0</span><span className={styles.live}><i/> Local demo</span></footer>
    </main>
  );
}
