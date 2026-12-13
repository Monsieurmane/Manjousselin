import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, MapPin, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { contactRequestSchema, saveContactRequest } from "@/lib/contactRequests";
import { ConsultationBooking } from "@/components/ConsultationBooking";

const emptyForm = { name: "", email: "", phone: "", project_type: "", message: "" };
const labels = {
  fr: { phone: "Téléphone (facultatif)", project: "Type de projet", choose: "Sélectionnez un type de projet", interior: "Revêtements de sol et design d’intérieur", graphic: "Design graphique et publicité", styling: "Stylisme de costumes pour hommes", other: "Autre projet", sending: "Envoi en cours…", success: "Votre demande a bien été enregistrée.", invalid: "Vérifiez les champs : nom, email, type de projet et message sont requis.", error: "Votre demande n’a pas pu être enregistrée. Réessayez ou contactez-nous directement." },
  en: { phone: "Phone (optional)", project: "Project type", choose: "Select a project type", interior: "Flooring and interior design", graphic: "Graphic design and advertising", styling: "Men’s suit styling", other: "Other project", sending: "Sending…", success: "Your request has been saved.", invalid: "Check the fields: name, email, project type and message are required.", error: "Your request could not be saved. Try again or contact us directly." },
  de: { phone: "Telefon (optional)", project: "Projektart", choose: "Projektart auswählen", interior: "Bodenbeläge und Raumgestaltung", graphic: "Grafikdesign und Werbung", styling: "Stilberatung für Herrenanzüge", other: "Anderes Projekt", sending: "Wird gesendet…", success: "Ihre Anfrage wurde gespeichert.", invalid: "Bitte prüfen Sie die Felder: Name, E-Mail, Projektart und Nachricht sind erforderlich.", error: "Ihre Anfrage konnte nicht gespeichert werden. Versuchen Sie es erneut oder kontaktieren Sie uns direkt." },
};

export const ContactSection = () => {
  const [form, setForm] = useState(emptyForm);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const submitting = useRef(false);
  const { lang, t } = useLanguage();
  const c = t.contact;
  const copy = labels[lang];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting.current) return;
    const validated = contactRequestSchema.safeParse(form);
    if (!validated.success) { setStatus(copy.invalid); return; }
    submitting.current = true;
    setPending(true);
    setStatus("");
    try {
      await saveContactRequest(validated.data);
      toast.success(copy.success);
      setStatus(copy.success);
      setForm(emptyForm);
    } catch {
      setStatus(copy.error);
    } finally {
      submitting.current = false;
      setPending(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-32 px-4 md:px-6 bg-secondary/20">
      <div className="container max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-20"
        >
          <p className="font-body text-[10px] md:text-xs tracking-[0.3em] uppercase text-primary mb-4">
            {c.subtitle[lang]}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-light text-foreground mb-6">
            {c.title[lang]}{" "}
            <span className="italic font-display text-gradient-gold">{c.titleHighlight[lang]}</span>
          </h2>
          <div className="w-16 h-px line-gold mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8 md:space-y-10"
          >
            <p className="font-body text-xs md:text-sm text-muted-foreground leading-[1.8] font-light">
              {c.intro[lang]}
            </p>
            <div className="space-y-4 md:space-y-6">
              {[
                { icon: Mail, text: "consult@manejousselin.com" },
                { icon: Phone, text: "+49 155 68 58 00 42" },
                { icon: MapPin, text: "Parcelles Assainies, Unit 26, Dakar" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-4">
                  <item.icon size={18} strokeWidth={1} className="text-primary" />
                  <span className="font-body text-xs md:text-sm text-muted-foreground">{item.text}</span>
                </div>
              ))}
            </div>
            <ConsultationBooking className="h-auto gap-3 rounded-none px-6 md:px-10 py-3 md:py-4 font-body text-[10px] md:text-xs tracking-[0.2em] uppercase" />
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 md:space-y-6"
          >
            <div>
              <label htmlFor="contact-name" className="font-body text-[10px] md:text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2 block">
                {c.nameLabel[lang]}
              </label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                maxLength={100}
                disabled={pending}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full bg-transparent border-b border-border py-2.5 md:py-3 text-foreground font-body text-xs md:text-sm focus:border-primary focus:outline-none transition-colors"
                placeholder={c.namePlaceholder[lang]}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="font-body text-[10px] md:text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2 block">
                {c.emailLabel[lang]}
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                autoComplete="email"
                maxLength={255}
                disabled={pending}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="w-full bg-transparent border-b border-border py-2.5 md:py-3 text-foreground font-body text-xs md:text-sm focus:border-primary focus:outline-none transition-colors"
                placeholder="votre@email.com"
              />
            </div>
            <div>
              <label htmlFor="contact-phone" className="font-body text-[10px] md:text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2 block">{copy.phone}</label>
              <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} pattern="[+0-9 ()\-]*" disabled={pending} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-transparent border-b border-border py-2.5 md:py-3 text-foreground font-body text-xs md:text-sm focus:border-primary focus:outline-none transition-colors" />
            </div>
            <div>
              <label htmlFor="contact-project" className="font-body text-[10px] md:text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2 block">{copy.project}</label>
              <select id="contact-project" name="project_type" required disabled={pending} value={form.project_type} onChange={(e) => setForm({ ...form, project_type: e.target.value })} className="w-full bg-background border-b border-border py-2.5 md:py-3 text-foreground font-body text-xs md:text-sm focus:border-primary focus:outline-none transition-colors">
                <option value="" disabled>{copy.choose}</option>
                {(["interior", "graphic", "styling", "other"] as const).map((type) => <option key={type} value={type}>{copy[type]}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="contact-message" className="font-body text-[10px] md:text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2 block">
                {c.msgLabel[lang]}
              </label>
              <textarea
                id="contact-message"
                name="message"
                maxLength={5000}
                disabled={pending}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                rows={4}
                className="w-full bg-transparent border-b border-border py-2.5 md:py-3 text-foreground font-body text-xs md:text-sm focus:border-primary focus:outline-none transition-colors resize-none"
                placeholder={c.msgPlaceholder[lang]}
              />
            </div>
            <Button
              type="submit"
              disabled={pending}
              className="group h-auto flex items-center gap-3 px-6 md:px-10 py-3 md:py-4 font-body text-[10px] md:text-xs tracking-[0.2em] uppercase transition-all duration-300"
            >
              {pending ? copy.sending : c.send[lang]}
              {pending ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} className="group-hover:translate-x-1 transition-transform" />}
            </Button>
            <p role="status" aria-live="polite" className="min-h-5 font-body text-xs text-muted-foreground">{status}</p>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
