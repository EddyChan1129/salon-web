"use client";

import { useLanguage } from "./language";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { priceLabel, services, stylists, works } from "../salon";
import { Photo } from "./editorial";
import { emptyDetails, lengths, restoreDraft, sampleDates, sampleTimeSlots, scheduleIsOpen, timeIsOpen, type BookingDraft } from "./booking-draft";

const steps = [
  ["Service", "Choose a service."],
  ["Stylist", "Choose a stylist."],
  ["Date & time", "Find a time."],
  ["Details", "Your details."],
  ["Review", "Review your appointment."],
  ["Done", "Preview complete."],
];

const contactFields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", missing: "Enter a name." },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", missing: "Enter a phone number." },
  { name: "email", label: "Email", type: "email", autoComplete: "email", missing: "Enter an email address." },
] as const;

type ContactField = (typeof contactFields)[number]["name"];

// The static build uses the same fallback until the browser can read its draft.
const subscribe = () => () => {};

export function BookingFromLink() {
  const { t } = useLanguage();
  const search = useSearchParams();
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const look = works.find((work) => work.id === search.get("look"));
  const requestedService = search.get("service") ?? look?.service;
  const requestedStylist = search.get("stylist") ?? look?.stylist;
  const service = services.find((item) => item.id === requestedService);
  const stylist = stylists.find((item) => item.id === requestedStylist && (!service || item.services.includes(service.id)));
  const storageKey = `nagi-booking-v1:${look?.id ?? ""}:${service?.id ?? ""}:${stylist?.id ?? ""}`;

  if (!ready) return <p className="frame fine-print">{t("Loading appointment options…")}</p>;
  return <BookingForm key={storageKey} storageKey={storageKey} initialService={service?.id ?? ""} initialStylist={stylist?.id ?? ""} look={look} />;
}

const dateFormatters = {
  "yue-Hant-HK": new Intl.DateTimeFormat("zh-HK", { timeZone: "Asia/Hong_Kong", weekday: "short", day: "numeric", month: "short" }),
  en: new Intl.DateTimeFormat("en-HK", { timeZone: "Asia/Hong_Kong", weekday: "short", day: "numeric", month: "short" }),
};

function BookingForm({ storageKey, initialService, initialStylist, look }: {
  storageKey: string;
  initialService: string;
  initialStylist: string;
  look?: (typeof works)[number];
}) {
  const { language, t } = useLanguage();
  const [dates] = useState(sampleDates);
  const initialDraft: BookingDraft = {
    step: look && initialService && initialStylist ? 2 : 0,
    serviceId: initialService,
    stylistId: initialStylist,
    lengthId: look?.length.split(" ")[0].toLowerCase() ?? "short",
    dateId: "",
    time: "",
    details: emptyDetails,
    cancelled: false,
  };
  const [{ draft, scheduleNotice }, setBooking] = useState(() => {
    const restored = restoreDraft(storageKey, initialDraft, dates);
    return {
      draft: restored.draft,
      scheduleNotice: restored.timeUnavailable ? "Your previous time is no longer available. Choose another time." : "",
    };
  });
  const [contactErrors, setContactErrors] = useState<Partial<Record<ContactField, string>>>({});
  const { step, serviceId, stylistId, lengthId, dateId, time, details, cancelled } = draft;
  const heading = useRef<HTMLHeadingElement>(null);
  const previousView = useRef({ step, cancelled });

  function updateDraft(changes: Partial<BookingDraft>, notice?: string) {
    setBooking((current) => ({
      draft: { ...current.draft, ...changes },
      scheduleNotice: notice ?? current.scheduleNotice,
    }));
  }

  useEffect(() => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(draft));
    } catch {
      // The form still works in browsers that block storage.
    }
  }, [draft, storageKey]);

  const service = services.find((item) => item.id === serviceId);
  const stylist = stylists.find((item) => item.id === stylistId);
  const length = lengths.find((item) => item.id === lengthId) ?? lengths[0];
  const duration = service ? service.duration + length.minutes : 0;
  const price = service ? service.price + length.adjustment + (stylist?.adjustment ?? 0) : 0;
  const date = dates.find((item) => item.id === dateId);
  const dateFormatter = dateFormatters[language];
  const appointmentTime = date && time ? t("{date} at {time} HKT", { date: dateFormatter.format(new Date(date.id)), time }) : undefined;
  const availableStylists = stylists.filter((item) => !service || item.services.includes(service.id));

  useEffect(() => {
    if (previousView.current.step === step && previousView.current.cancelled === cancelled) return;
    previousView.current = { step, cancelled };
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest" });
  }, [step, cancelled]);

  function updateService(selected: string) {
    if (selected === serviceId) return;
    updateDraft({
      serviceId: selected,
      stylistId: stylist?.services.includes(selected) ? stylistId : "",
      dateId: "",
      time: "",
    }, dateId ? "The service changed. Select a new date and time." : undefined);
  }

  function updateStylist(selected: string) {
    if (selected === stylistId) return;
    updateDraft(
      { stylistId: selected, dateId: "", time: "" },
      dateId ? "The stylist changed. Select a new date and time." : undefined,
    );
  }

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 0 && !service) return;
    if (step === 2 && (!date || !scheduleIsOpen(date.weekday, stylistId) || !timeIsOpen(time, date.weekday, duration))) return;
    updateDraft({ step: step + 1 });
  }

  const estimate = service ? (service.consultation ? t("From {price}", { price: priceLabel(price) }) : priceLabel(price)) : undefined;
  const adjustments = [
    [t("{length} hair", { length: t(length.name) }), length.adjustment],
    [stylist?.name ?? t("Stylist"), stylist?.adjustment ?? 0],
  ] as const;

  const summary = [
    ["Service", service && t(service.name)],
    ["Stylist", stylist?.name ?? t("Any available stylist")],
    ["Hair length", t(length.name)],
    ["Date & time", appointmentTime],
    ["Duration", duration ? t("{minutes} min", { minutes: duration }) : undefined],
    ["Estimate", estimate],
  ] as const;

  return (
    <div className="frame booking-layout">
      <div className="booking-step-heading">
        <ol className="booking-progress" aria-label={t("Booking progress")}>
          {steps.map(([label], index) => (
            <li key={label} aria-current={index === step ? "step" : undefined} data-done={index < step}>{t(label)}</li>
          ))}
        </ol>
        <h2 ref={heading} tabIndex={-1}>{t(cancelled ? "Preview cancelled." : steps[step][1])}</h2>
        <p className="fine-print">{t("Step {step} of {total}", { step: step + 1, total: steps.length })}</p>
      </div>

      <aside className="booking-aside" aria-label={t("Appointment summary")}>
        <div className="booking-overview">
          {look && <Photo src={look.image} alt="" sizes="72px" />}
          <div className="booking-selection">
            {look ? <Link href={`/portfolio/${look.id}`}>{t(look.name)}</Link> : <h3>{t("Your appointment")}</h3>}
            {service && <p>{t(service.name)} · {stylist?.name ?? t("Any available stylist")} · {t("{minutes} min", { minutes: duration })}</p>}
          </div>
          {estimate && !cancelled && <p className="booking-estimate" aria-live="polite"><span>{t("Estimate")}</span><strong>{estimate}</strong></p>}
        </div>
        {cancelled ? <p className="fine-print">{t("Cancelled")}</p> : (
          <>
            {appointmentTime && <p className="fine-print booking-selected-time">{appointmentTime}</p>}
            <p className="fine-print booking-notice" id="booking-schedule-notice" role="status">{t(scheduleNotice)}</p>
            {service && (
              <details className="booking-price-details">
                <summary>{t("Price breakdown")}</summary>
                <dl>
                  <div><dt>{t(service.name)}</dt><dd>{priceLabel(service.price)}</dd></div>
                  {adjustments.filter(([, value]) => value > 0).map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>+{priceLabel(value)}</dd></div>
                  ))}
                </dl>
                {service.consultation && <p className="fine-print">{t("Final price confirmed at consultation.")}</p>}
              </details>
            )}
            {step >= 2 && step < 5 && (
              <div className="booking-edit">
                <button type="button" className="text-link" onClick={() => updateDraft({ step: 0 })}>{t("Change service or length")}</button>
                <button type="button" className="text-link" onClick={() => updateDraft({ step: 1 })}>{t("Change stylist")}</button>
              </div>
            )}
          </>
        )}
      </aside>

      <div className="booking-main">
        {step < 5 ? (
          <form onSubmit={advance}>
            {step === 0 && (
              <>
                <fieldset className="booking-options">
                  <legend className="sr-only">{t("Service")}</legend>
                  {services.map((item) => (
                    <label className="choice service-choice" key={item.id}>
                      <input type="radio" name="service" checked={serviceId === item.id} onChange={() => updateService(item.id)} required />
                      <span>{t(item.name)}<small>{t("{minutes} min", { minutes: item.duration })}{item.consultation && ` · ${t("Consultation required")}`}</small></span>
                      <span className="choice-meta">{t("Base {price}", { price: priceLabel(item.price) })}</span>
                    </label>
                  ))}
                </fieldset>
                <label className="booking-length">{t("Hair length")}
                  <select value={lengthId} onChange={(event) => {
                    updateDraft(
                      { lengthId: event.target.value, time: "" },
                      time ? "The hair length changed. Select a new time." : undefined,
                    );
                  }}>
                    {lengths.map((item) => <option value={item.id} key={item.id}>{t(item.name)}</option>)}
                  </select>
                </label>
              </>
            )}

            {step === 1 && (
              <fieldset className="booking-options">
                <legend className="sr-only">{t("Stylist")}</legend>
                <label className="choice">
                  <input type="radio" name="stylist" checked={stylistId === ""} onChange={() => updateStylist("")} />
                  <span>{t("Any available stylist")}</span>
                </label>
                {availableStylists.map((item) => (
                  <label className="choice" key={item.id}>
                    <input type="radio" name="stylist" checked={stylistId === item.id} onChange={() => updateStylist(item.id)} />
                    <span>{item.name}<small>{t(item.role)}</small></span>
                    {item.adjustment > 0 && <span className="choice-meta">+{priceLabel(item.adjustment)}</span>}
                  </label>
                ))}
              </fieldset>
            )}

            {step === 2 && (
              <>
                <p className="fine-print">{t("Sample availability · Hong Kong time")}</p>
                <fieldset className="slot-group" aria-describedby={scheduleNotice ? "booking-schedule-notice" : undefined}>
                  <legend>{t("Available dates")}</legend>
                  <div className="slot-grid">
                    {dates.map((item) => (
                      <button key={item.id} type="button" className="slot" aria-pressed={dateId === item.id} disabled={!scheduleIsOpen(item.weekday, stylistId)} onClick={() => {
                        if (dateId === item.id) return;
                        updateDraft({ dateId: item.id, time: "" });
                      }}>{dateFormatter.format(new Date(item.id))}</button>
                    ))}
                  </div>
                </fieldset>
                {date && (
                  <fieldset className="slot-group">
                    <legend>{t("Available times")}</legend>
                    <div className="slot-grid">
                      {sampleTimeSlots.map((slot) => (
                        <button key={slot} type="button" className="slot" aria-pressed={time === slot} disabled={!timeIsOpen(slot, date.weekday, duration)} onClick={() => {
                          updateDraft({ time: slot }, "");
                        }}>{slot}</button>
                      ))}
                    </div>
                  </fieldset>
                )}
              </>
            )}

            {step === 3 && (
              <div className="booking-fields">
                <p className="fine-print">{t("Use sample details. Name, phone and email are required.")}</p>
                {contactFields.map((field) => (
                  <div className="booking-field" key={field.name}>
                    <label htmlFor={`contact-${field.name}`}>{t(field.label)}</label>
                    <input
                      id={`contact-${field.name}`}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      value={details[field.name]}
                      required
                      aria-invalid={contactErrors[field.name] ? true : undefined}
                      aria-describedby={contactErrors[field.name] ? `error-${field.name}` : undefined}
                      onChange={(event) => {
                        updateDraft({ details: { ...details, [field.name]: event.target.value } });
                        setContactErrors((errors) => ({ ...errors, [field.name]: undefined }));
                      }}
                      onInvalid={(event) => {
                        const message = event.currentTarget.validity.typeMismatch ? "Enter an email address like name@example.com." : field.missing;
                        setContactErrors((errors) => ({ ...errors, [field.name]: message }));
                      }}
                    />
                    {contactErrors[field.name] && <p className="booking-field-error" id={`error-${field.name}`}>{t(contactErrors[field.name] ?? "")}</p>}
                  </div>
                ))}
                <label>{t("Notes (optional)")}<textarea rows={3} value={details.notes} onChange={(event) => updateDraft({ details: { ...details, notes: event.target.value } })} /></label>
              </div>
            )}

            {step === 4 && (
              <>
                <dl className="detail-list booking-review">
                  {summary.map(([label, value]) => <div key={label}><dt>{t(label)}</dt><dd>{value}</dd></div>)}
                  <div><dt>{t("Contact")}</dt><dd>{details.name}<br />{details.phone}<br />{details.email}</dd></div>
                  {details.notes && <div><dt>{t("Notes")}</dt><dd>{details.notes}</dd></div>}
                </dl>
                {service?.consultation && <p className="fine-print">{t("The final price would be confirmed during a consultation.")}</p>}
              </>
            )}

            <div className="form-actions booking-actions">
              {step > 0 && <button type="button" className="text-link" onClick={() => updateDraft({ step: step - 1 })}>{t("Back")}</button>}
              <button className="button button-dark" type="submit" disabled={(step === 0 && !service) || (step === 2 && !time)}>{t(step === 4 ? "Confirm preview" : "Continue")}</button>
            </div>
          </form>
        ) : (
          <div className="booking-complete">
            {cancelled ? (
              <p>{t("The sample appointment has been removed from this preview.")}</p>
            ) : (
              <>
                <p>{t("Your sample appointment is set for")} <strong>{appointmentTime}</strong>{language === "en" ? "." : "。"}</p>
                <p>{t("Preview only. No reservation or email is sent.")}</p>
                <div className="form-actions">
                  <button type="button" className="button button-outline" onClick={() => { updateDraft({ dateId: "", time: "", step: 2 }); }}>{t("Reschedule preview")}</button>
                  <button type="button" className="text-link" onClick={() => updateDraft({ cancelled: true, details: emptyDetails })}>{t("Cancel preview")}</button>
                </div>
              </>
            )}
            <div className="form-actions">
              <button type="button" className="text-link" onClick={() => setBooking({ draft: initialDraft, scheduleNotice: "" })}>{t("Start a new preview")}</button>
              <Link className="text-link" href="/">{t("Return home")}</Link>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
