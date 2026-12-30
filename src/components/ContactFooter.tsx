import React, { FormEvent, useState } from 'react';
import { AGENCY_CONFIG, Lang, PACKAGES_DATA, UI_COPY } from '../data/fertData';
import { BrandLockup } from './BrandMark';
import { ArrowUpRightIcon, PhoneIcon } from './Icons';
import { SectionBackdrop } from './SectionBackdrop';

interface ContactFooterProps {
  lang: Lang;
  selectedPackageId: string;
  onChangePackageId: (packageId: string) => void;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'fallback' | 'error' | 'invalid';

export const ContactFooter: React.FC<ContactFooterProps> = ({
  lang,
  selectedPackageId,
  onChangePackageId,
}) => {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [contact, setContact] = useState('');
  const [brief, setBrief] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const selectedPackageLabel =
    PACKAGES_DATA.find((pkg) => pkg.id === selectedPackageId)?.name[lang] ??
    UI_COPY.contact.form.packageCustomOption[lang];

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[FERT CREATIVES] ${brand.trim() || 'Project Brief'} | ${selectedPackageLabel}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nBrand: ${brand.trim()}\nPhone/Telegram: ${contact.trim()}\nPackage: ${selectedPackageLabel}\n\nBrief:\n${brief.trim()}`
    );
    return `mailto:${AGENCY_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!name.trim() || !brand.trim() || !contact.trim()) {
      setSubmitState('invalid');
      return;
    }

    const payload = {
      name: name.trim(),
      brand: brand.trim(),
      contact: contact.trim(),
      packageId: selectedPackageId,
      packageName: selectedPackageLabel,
      brief: brief.trim(),
      language: lang,
      submittedAt: new Date().toISOString(),
    };

    if (!AGENCY_CONFIG.supabaseFunctionUrl) {
      setSubmitState('fallback');
      return;
    }

    setSubmitState('submitting');
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (AGENCY_CONFIG.supabaseAnonKey) {
        headers.Authorization = `Bearer ${AGENCY_CONFIG.supabaseAnonKey}`;
      }

      const res = await fetch(AGENCY_CONFIG.supabaseFunctionUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setSubmitState('success');
      setName('');
      setBrand('');
      setContact('');
      setBrief('');
    } catch {
      setSubmitState('error');
    }
  };

  return (
    <>
      <section id="contact" className="section surface-forest">
        <SectionBackdrop variant="contact" />
        <div className="container contact-grid">
          <div>
            <p className="eyebrow">{UI_COPY.contact.eyebrow[lang]}</p>
            <h2 className="section-title">{UI_COPY.contact.title[lang]}</h2>
            <p className="section-lead" style={{ marginTop: '0.85rem' }}>
              {UI_COPY.contact.lead[lang]}
            </p>

            <div className="contact-channels">
              <a href={AGENCY_CONFIG.contactPhoneHref} className="contact-channel-item">
                <div>
                  <span className="channel-label">{UI_COPY.contact.phoneLabel[lang]}</span>
                  <span className="channel-value">{AGENCY_CONFIG.contactPhoneDisplay}</span>
                </div>
                <PhoneIcon size={17} />
              </a>

              <a href={`mailto:${AGENCY_CONFIG.email}`} className="contact-channel-item">
                <div>
                  <span className="channel-label">{UI_COPY.contact.emailLabel[lang]}</span>
                  <span className="channel-value">{AGENCY_CONFIG.email}</span>
                </div>
                <ArrowUpRightIcon size={17} />
              </a>

              <a
                href={AGENCY_CONFIG.socialLinks[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-item"
              >
                <div>
                  <span className="channel-label">{UI_COPY.contact.handleLabel[lang]}</span>
                  <span className="channel-value">{AGENCY_CONFIG.handle}</span>
                </div>
                <ArrowUpRightIcon size={17} />
              </a>
            </div>
          </div>

          <div className="inquiry-card">
            <form onSubmit={handleSubmit} className="form-grid" noValidate>
              <div className="form-row-2">
                <div>
                  <label htmlFor="fert-name" className="field-label">
                    {UI_COPY.contact.form.nameLabel[lang]} *
                  </label>
                  <input
                    id="fert-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={UI_COPY.contact.form.namePlaceholder[lang]}
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="fert-brand" className="field-label">
                    {UI_COPY.contact.form.brandLabel[lang]} *
                  </label>
                  <input
                    id="fert-brand"
                    name="brand"
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder={UI_COPY.contact.form.brandPlaceholder[lang]}
                    className="field-input"
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div>
                  <label htmlFor="fert-contact" className="field-label">
                    {UI_COPY.contact.form.contactLabel[lang]} *
                  </label>
                  <input
                    id="fert-contact"
                    name="contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder={UI_COPY.contact.form.contactPlaceholder[lang]}
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="fert-package" className="field-label">
                    {UI_COPY.contact.form.packageLabel[lang]}
                  </label>
                  <select
                    id="fert-package"
                    name="package"
                    value={selectedPackageId}
                    onChange={(e) => onChangePackageId(e.target.value)}
                    className="field-select"
                  >
                    {PACKAGES_DATA.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.name[lang]}
                      </option>
                    ))}
                    <option value="custom">{UI_COPY.contact.form.packageCustomOption[lang]}</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="fert-brief" className="field-label">
                  {UI_COPY.contact.form.briefLabel[lang]}
                </label>
                <textarea
                  id="fert-brief"
                  name="brief"
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder={UI_COPY.contact.form.briefPlaceholder[lang]}
                  className="field-textarea"
                />
              </div>

              {submitState === 'invalid' && (
                <div className="form-feedback form-feedback--error" role="alert">
                  {UI_COPY.contact.form.validationMsg[lang]}
                </div>
              )}

              {submitState === 'success' && (
                <div className="form-feedback" role="status">
                  {UI_COPY.contact.form.successMsg[lang]}
                </div>
              )}

              {submitState === 'fallback' && (
                <div className="form-feedback" role="status">
                  <p style={{ margin: '0 0 0.65rem' }}>{UI_COPY.contact.form.fallbackMsg[lang]}</p>
                  <a href={buildMailtoHref()} className="btn btn-primary-on-dark">
                    {UI_COPY.contact.form.fallbackEmailAction[lang]}
                  </a>
                </div>
              )}

              {submitState === 'error' && (
                <div className="form-feedback form-feedback--error" role="alert">
                  <p style={{ margin: '0 0 0.65rem' }}>{UI_COPY.contact.form.errorMsg[lang]}</p>
                  <a href={buildMailtoHref()} className="btn btn-secondary-on-dark">
                    {UI_COPY.contact.form.fallbackEmailAction[lang]}
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className="btn btn-primary-on-dark"
                style={{ width: '100%' }}
              >
                {submitState === 'submitting'
                  ? UI_COPY.contact.form.submittingBtn[lang]
                  : UI_COPY.contact.form.submitBtn[lang]}
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <BrandLockup variant="light" emblemSize={32} />

          <div className="footer-meta">
            <a href={AGENCY_CONFIG.contactPhoneHref}>{AGENCY_CONFIG.contactPhoneDisplay}</a>
            <a href={`mailto:${AGENCY_CONFIG.email}`}>{AGENCY_CONFIG.email}</a>
            <span>{AGENCY_CONFIG.handle}</span>
            {AGENCY_CONFIG.socialLinks.map((soc) => (
              <a key={soc.label} href={soc.url} target="_blank" rel="noopener noreferrer">
                {soc.label}
              </a>
            ))}
          </div>

          <p style={{ margin: 0, fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.74)' }}>
            © {new Date().getFullYear()} {UI_COPY.contact.footerRights[lang]}
          </p>
        </div>
      </footer>
    </>
  );
};
