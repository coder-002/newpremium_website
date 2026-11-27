import Image from "next/image";
import { ArrowRight, CreditCard, MessageSquare, Smartphone, Tablet } from "lucide-react";
import NavArea from "@/components/NavArea";
import PageEffects from "@/components/PageEffects";
import { type Lang, t, ta } from "@/lib/i18n";
import { href } from "@/lib/routes";

export default function ProductsPage({ lang }: { lang: Lang }) {
  return (
    <div id="page-products" className="page active">
      <section className="page-hero">
        <div className="page-hero-inner" style={{ gridTemplateColumns: "1fr" }}>
          <div>
            <div className="page-hero-kicker">{t(lang, "Product Suite · Nepal-built")}</div>
            <h1 className="page-hero-title">{t(lang, "Every channel your institution needs")}</h1>
            <p className="page-hero-desc">
              {t(lang, "Core banking, CBS Lite, mobile, ATM, SMS, and mobile collector — each product connects to the same ledger and is built for Nepal's cooperatives, microfinances, and credit unions.")}
            </p>
          </div>
        </div>
      </section>
      <section className="section products-section">
        <div className="section-inner">
          <div className="products-grid">
            <NavArea as="div" href={href(lang, "cbs")} className="product-card featured">
              <div className="product-icon product-icon-logo">
                <Image src="/assets/images/brand/premium-cbs.png" width={857} height={315} className="product-logo" alt={ta(lang, "alt", "Premium CBS")} />
              </div>
              <div className="product-title">{t(lang, "Premium CBS — Core Banking Solution")}</div>
              <div className="product-desc">
                {t(lang, "The backbone of your institution. A fully integrated, multi-branch core banking platform purpose-built for Nepal's cooperatives and microfinances. NCRA-compliant, real-time, and built to handle deposits, loans, GL, and MIS reporting.")}
              </div>
              <div className="product-features">
                <span className="product-feature-tag">{t(lang, "Multi-Branch")}</span>
                <span className="product-feature-tag">{t(lang, "Deposit & Savings")}</span>
                <span className="product-feature-tag">{t(lang, "Loan & EMI")}</span>
                <span className="product-feature-tag">{t(lang, "NCRA Reports")}</span>
              </div>
              <span className="product-link">
                <span>{t(lang, "Explore Premium CBS")}</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </NavArea>
            <NavArea as="div" href={href(lang, "cbs-lite")} className="product-card lite">
              <Image src="/assets/images/brand/premium-cbs-lite.webp" width={600} height={220} className="lite-logo-card" alt={ta(lang, "alt", "Premium CBS Lite")} />
              <div className="lite-badge">{t(lang, "New Edition of Premium CBS")}</div>
              <div className="product-title">{t(lang, "Premium CBS Lite")}</div>
              <div className="product-desc">{t(lang, "The lighter, cloud-first edition of Premium CBS — the same trusted core, simplified for smaller cooperatives.")}</div>
              <div className="product-features">
                <span className="product-feature-tag">{t(lang, "Modular")}</span>
                <span className="product-feature-tag">{t(lang, "Cloud-based")}</span>
                <span className="product-feature-tag">{t(lang, "Compliant")}</span>
              </div>
              <span className="product-link">
                <span>{t(lang, "Explore Premium CBS Lite")}</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </NavArea>
            <NavArea as="div" href={href(lang, "mobile")} className="product-card">
              <div className="product-icon" aria-hidden="true">
                <Smartphone size={18} strokeWidth={1.5} />
              </div>
              <div className="product-title">{t(lang, "Mobile Banking")}</div>
              <div className="product-desc">{t(lang, "Secure mobile banking and payments for members: balances, bills, wallets, QR, and cardless ATM withdrawals.")}</div>
              <div className="product-features">
                <span className="product-feature-tag">{t(lang, "Account Access")}</span>
                <span className="product-feature-tag">{t(lang, "Utility Payments")}</span>
                <span className="product-feature-tag">{t(lang, "QR Payments")}</span>
              </div>
              <span className="product-link">
                <span>{t(lang, "Explore Mobile Banking")}</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </NavArea>
            <NavArea as="div" href={href(lang, "atm")} className="product-card">
              <div className="product-icon" aria-hidden="true">
                <CreditCard size={18} strokeWidth={1.5} />
              </div>
              <div className="product-title">{t(lang, "ATM Banking — SCT Integration")}</div>
              <div className="product-desc">
                {t(lang, "Premium CBS is already integrated with Smart Choice Technologies, Nepal's ATM provider. Issue SCT debit and prepaid chip cards, reach the nationwide ATM and POS networks, and settle through the SCT report, request, and dispute portals.")}
              </div>
              <div className="product-features">
                <span className="product-feature-tag">{t(lang, "SCT Debit Card")}</span>
                <span className="product-feature-tag">{t(lang, "ATM & POS")}</span>
                <span className="product-feature-tag">{t(lang, "CRMS & DMS")}</span>
              </div>
              <span className="product-link">
                <span>{t(lang, "Explore ATM Banking")}</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </NavArea>
            <NavArea as="div" href={href(lang, "sms")} className="product-card">
              <div className="product-icon" aria-hidden="true">
                <MessageSquare size={18} strokeWidth={1.5} />
              </div>
              <div className="product-title">{t(lang, "SMS Banking")}</div>
              <div className="product-desc">
                {t(lang, "Text members when money moves: deposits, withdrawals, loan dues and receipts, FD maturity, recurring installments, and loan maturity. You can also send occasion wishes, news, and advertisements.")}
              </div>
              <div className="product-features">
                <span className="product-feature-tag">{t(lang, "Deposit Alerts")}</span>
                <span className="product-feature-tag">{t(lang, "Loan Alerts")}</span>
                <span className="product-feature-tag">{t(lang, "FD Maturity")}</span>
              </div>
              <span className="product-link">
                <span>{t(lang, "Explore SMS Banking")}</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </NavArea>
            <NavArea as="div" href={href(lang, "tablet")} className="product-card">
              <div className="product-icon" aria-hidden="true">
                <Tablet size={18} strokeWidth={1.5} />
              </div>
              <div className="product-title">{t(lang, "Premium Mobile Collector")}</div>
              <div className="product-desc">
                {t(lang, "A digital collection app for field teams. Collectors record transactions in real time, sync directly with the banking system, and give members instant deposit and loan collection receipts.")}
              </div>
              <div className="product-features">
                <span className="product-feature-tag">{t(lang, "Real-time Recording")}</span>
                <span className="product-feature-tag">{t(lang, "Direct Sync")}</span>
                <span className="product-feature-tag">{t(lang, "Instant Receipt")}</span>
              </div>
              <span className="product-link">
                <span>{t(lang, "Explore Mobile Collector")}</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </NavArea>
          </div>
        </div>
      </section>
      <PageEffects />
    </div>
  );
}
