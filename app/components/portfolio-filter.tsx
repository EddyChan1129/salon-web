"use client";

import { useLanguage } from "./language";
import { useState } from "react";
import { shapes, stylists, works } from "../salon";
import { WorkGrid } from "./editorial";

const categories = ["Short Hair", "Medium Hair", "Long Hair", "Bob", "Layered Cut", "Perm", "Hair Colour", "Men's Hairstyle"];

export function PortfolioFilter() {
  const { t } = useLanguage();
  const [category, setCategory] = useState("");
  const [shape, setShape] = useState("");
  const [stylist, setStylist] = useState("");
  const filtered = works.filter((work) =>
    (!category || work.length === category || work.tags.includes(category)) &&
    (!shape || work.shapes.includes(shape)) &&
    (!stylist || work.stylist === stylist)
  );

  function reset() {
    setCategory("");
    setShape("");
    setStylist("");
  }

  return (
    <section className="frame portfolio-content" aria-label={t("Filter hairstyle works")}>
      <div className="portfolio-filters">
        <label>{t("Style")}<select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">{t("All styles")}</option>
          {categories.map((item) => <option key={item} value={item}>{t(item)}</option>)}
        </select></label>
        <label>{t("Face shape")}<select value={shape} onChange={(event) => setShape(event.target.value)}>
          <option value="">{t("All shapes")}</option>
          {shapes.map((item) => <option key={item.id} value={item.id}>{t(item.name)}</option>)}
        </select></label>
        <label>{t("Stylist")}<select value={stylist} onChange={(event) => setStylist(event.target.value)}>
          <option value="">{t("All stylists")}</option>
          {stylists.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select></label>
        {(category || shape || stylist) && <button className="text-link" type="button" onClick={reset}>{t("Clear filters")}</button>}
      </div>
      <p className="fine-print portfolio-count" role="status">{t(filtered.length === 1 ? "{count} look" : "{count} looks", { count: filtered.length })}</p>
      {filtered.length ? <WorkGrid key={`${category}-${shape}-${stylist}`} items={filtered} /> : <p className="empty-state">{t("No looks match these filters. Try a different combination.")}</p>}
    </section>
  );
}
