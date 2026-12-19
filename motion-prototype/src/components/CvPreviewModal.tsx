import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import {
  FEATURED_PROJECTS,
  OWNER_PROFILE,
  UI_COPY,
  type Locale,
} from '../data/profileData';

interface CvPreviewModalProps {
  open: boolean;
  locale: Locale;
  reducedMotion: boolean;
  onClose: () => void;
  onOpenExternal: (url: string, label?: string) => void;
}

function toEmbedPdfUrl(rawUrl: string): string {
  const url = rawUrl.trim();
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveMatch) {
    return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
  }
  return url;
}

export function CvPreviewModal({
  open,
  locale,
  reducedMotion,
  onClose,
  onOpenExternal,
}: CvPreviewModalProps) {
  const cvUrl = OWNER_PROFILE.cvUrl.trim();
  const hasPdfFile = cvUrl.length > 0;
  const isExternalPdf = /^https?:\/\//i.test(cvUrl);
  const copy = UI_COPY.cvModal;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleDownloadPdf = () => {
    if (!hasPdfFile) {
      window.print();
      return;
    }
    if (isExternalPdf) {
      onOpenExternal(cvUrl, `${OWNER_PROFILE.fullName} · CV (PDF)`);
      return;
    }
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'Cao-Minh-Thong-CV.pdf';
    link.click();
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="cv-modal-backdrop"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="cv-modal"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={
              reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }
            }
            transition={{
              duration: reducedMotion ? 0.01 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Sticky Header */}
            <div className="cv-modal__header">
              <div className="cv-modal__title-group">
                <span className="mono-chip mono-chip--accent">
                  <FileText size={13} />
                  {copy.badge[locale]}
                </span>
                <h3 id="cv-modal-title" className="cv-modal__title">
                  {OWNER_PROFILE.fullName} — {OWNER_PROFILE.role}
                </h3>
              </div>

              <div className="cv-modal__actions">
                <button
                  type="button"
                  className="cta-primary cv-modal__download-btn"
                  onClick={handleDownloadPdf}
                >
                  {hasPdfFile ? <Download size={15} /> : <Printer size={15} />}
                  <span>
                    {hasPdfFile
                      ? copy.downloadPdf[locale]
                      : copy.printSavePdf[locale]}
                  </span>
                </button>

                {hasPdfFile && isExternalPdf && (
                  <button
                    type="button"
                    className="cta-secondary cv-modal__open-btn"
                    onClick={() =>
                      onOpenExternal(cvUrl, `${OWNER_PROFILE.fullName} · CV (PDF)`)
                    }
                    aria-label={copy.openNewTab[locale]}
                    title={copy.openNewTab[locale]}
                  >
                    <ExternalLink size={15} />
                  </button>
                )}

                <button
                  type="button"
                  className="drawer-close"
                  onClick={onClose}
                  aria-label={copy.closeAria[locale]}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="cv-modal__body" data-lenis-prevent>
              {hasPdfFile ? (
                <iframe
                  src={toEmbedPdfUrl(cvUrl)}
                  title={`${OWNER_PROFILE.fullName} CV Preview`}
                  className="cv-modal__iframe"
                />
              ) : (
                <div className="cv-sheet">
                  <div className="cv-sheet__notice">
                    <FileText size={15} />
                    <span>{copy.quickPreviewNote[locale]}</span>
                  </div>

                  {/* Header Block */}
                  <div className="cv-sheet__head">
                    <div>
                      <h4 className="cv-sheet__name">{OWNER_PROFILE.fullName}</h4>
                      <p className="cv-sheet__role">
                        {OWNER_PROFILE.role} · {OWNER_PROFILE.focus}
                      </p>
                    </div>
                    <div className="cv-sheet__contacts">
                      <span>
                        <MapPin size={13} />
                        {OWNER_PROFILE.location[locale]}
                      </span>
                      <span>
                        <Mail size={13} />
                        {OWNER_PROFILE.email}
                      </span>
                      <span>
                        <Phone size={13} />
                        {OWNER_PROFILE.phone}
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <section className="cv-sheet__section">
                    <div className="cv-sheet__section-title">
                      {copy.summaryTitle[locale]}
                    </div>
                    <p className="cv-sheet__text">{OWNER_PROFILE.tagline[locale]}</p>
                  </section>

                  {/* Education */}
                  <section className="cv-sheet__section">
                    <div className="cv-sheet__section-title">
                      {copy.educationTitle[locale]}
                    </div>
                    <div className="cv-sheet__edu">
                      <div>
                        <div className="cv-sheet__edu-school">
                          <GraduationCap size={16} />
                          <span>{OWNER_PROFILE.education.schoolName[locale]}</span>
                        </div>
                        <p className="cv-sheet__text">
                          {OWNER_PROFILE.education.major[locale]}
                        </p>
                      </div>
                      <span className="education-gpa-pill">
                        <Award size={14} />
                        <span>
                          GPA: <strong>{OWNER_PROFILE.education.gpa}</strong>
                        </span>
                      </span>
                    </div>
                  </section>

                  {/* Skills */}
                  <section className="cv-sheet__section">
                    <div className="cv-sheet__section-title">
                      {copy.skillsTitle[locale]}
                    </div>
                    <div className="cv-sheet__skills-grid">
                      {UI_COPY.aboutSection.cards.map((card) => (
                        <div key={card.title} className="cv-sheet__skill-item">
                          <div className="cv-sheet__skill-label">
                            {card.label[locale]}
                          </div>
                          <div className="cv-sheet__skill-value">{card.title}</div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Selected Projects */}
                  <section className="cv-sheet__section">
                    <div className="cv-sheet__section-title">
                      {copy.projectsTitle[locale]}
                    </div>
                    <div className="cv-sheet__projects">
                      {FEATURED_PROJECTS.map((project) => (
                        <div key={project.id} className="cv-sheet__project">
                          <div className="cv-sheet__project-head">
                            <strong>{project.title}</strong>
                            <span>
                              {project.role[locale]} · {project.year}
                            </span>
                          </div>
                          <p className="cv-sheet__text">{project.summary[locale]}</p>
                          <div className="stack-list">
                            {project.stack.map((tech) => (
                              <span key={tech} className="stack-pill">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
