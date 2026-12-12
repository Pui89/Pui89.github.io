/* PUI89 Product Detail Platform v2.0
 * Local, dependency-free renderer for the six bilingual product detail pages.
 * Data is local JSON; missing evidence is shown as NOT YET VERIFIED, never inferred.
 */
(() => {
  "use strict";
  const root = document.getElementById("pui89-product-detail-v2");
  if (!root) return;
  const slug = root.dataset.product;
  const locale = root.dataset.locale === "th" ? "th" : "en";
  const text = (value) => typeof value === "string" ? value : (value && (value[locale] || value.en)) || "";
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
  const labels = locale === "th" ? {
    eyebrow:"PUI89 PRODUCT ENGINEERING STANDARD V2.0",
    title:"รายละเอียดผลิตภัณฑ์และหลักฐานทางวิศวกรรม",
    intro:"โครงสร้างมาตรฐานเดียวกันสำหรับผลิตภัณฑ์ทั้งหก เชื่อมโยงกับ Shared AI Core และแสดงข้อเท็จจริงตามหลักฐาน",
    status:"สถานะผลิตภัณฑ์", hardware:"สถานะฮาร์ดแวร์", repo:"GitHub Repository",
    note:"ข้อกำหนดและเป้าหมายไม่ใช่ผลการวัดจริง ภาพแนวคิดไม่ใช่หลักฐานว่ามีฮาร์ดแวร์ต้นแบบ",
    loading:"กำลังโหลดข้อมูลผลิตภัณฑ์…",
    error:"ไม่สามารถโหลดข้อมูลรายละเอียดผลิตภัณฑ์ได้ โปรดตรวจสอบไฟล์ข้อมูลใน GitHub Repository."
  } : {
    eyebrow:"PUI89 PRODUCT ENGINEERING STANDARD V2.0",
    title:"Product Detail & Engineering Evidence",
    intro:"One consistent, evidence-led structure for all six products, connected to the Shared AI Core.",
    status:"Product status", hardware:"Hardware status", repo:"GitHub Repository",
    note:"Requirements and targets are not measured results. Concept illustrations are not evidence of a physical prototype.",
    loading:"Loading product detail…",
    error:"Product detail data could not be loaded. Check the product data file in the GitHub repository."
  };
  root.innerHTML = '<div class="pui89pd-loading" role="status">' + esc(labels.loading) + '</div>';
  fetch("./data/product-details-v2/" + encodeURIComponent(slug) + ".json")
    .then((response) => { if (!response.ok) throw new Error("HTTP " + response.status); return response.json(); })
    .then((data) => {
      if (!Array.isArray(data.sections) || data.sections.length !== 12) throw new Error("Expected 12 sections");
      const sectionHtml = data.sections.map((section, index) => {
        const title = text(section.title);
        const summary = text(section.summary);
        const evidence = text(section.evidence);
        const status = section.status || "SPECIFIED";
        return '<article class="pui89pd-card" id="pui89pd-' + esc(section.id) + '">' +
          '<div class="pui89pd-card-top"><span class="pui89pd-number">' + String(index + 1).padStart(2,"0") + '</span>' +
          '<span class="pui89pd-state">' + esc(status) + '</span></div>' +
          '<h3>' + esc(title) + '</h3><p>' + esc(summary) + '</p>' +
          (evidence ? '<p class="pui89pd-evidence"><strong>' + (locale === "th" ? "หลักฐานและข้อจำกัด: " : "Evidence & limits: ") + '</strong>' + esc(evidence) + '</p>' : '') +
          '</article>';
      }).join("");
      const specs = (data.specifications || []).map((item) =>
        '<li><strong>' + esc(text(item.label)) + ':</strong> ' + esc(text(item.value)) +
        (item.kind ? ' <span class="pui89pd-kind">' + esc(item.kind) + '</span>' : '') + '</li>'
      ).join("");
      root.innerHTML =
        '<section class="pui89pd-shell" aria-labelledby="pui89pd-title">' +
          '<header class="pui89pd-header"><p class="pui89pd-eyebrow">' + esc(labels.eyebrow) + '</p>' +
          '<h2 id="pui89pd-title">' + esc(labels.title) + '</h2><p>' + esc(labels.intro) + '</p>' +
          '<div class="pui89pd-statusline"><span><b>' + esc(labels.status) + ':</b> ' + esc(data.product_status || "SPECIFIED") + '</span>' +
          '<span><b>' + esc(labels.hardware) + ':</b> ' + esc(data.hardware_status || "NOT YET VERIFIED") + '</span></div>' +
          '<p class="pui89pd-note">' + esc(labels.note) + '</p></header>' +
          (specs ? '<section class="pui89pd-specs"><h3>' + (locale === "th" ? "ข้อกำหนดทางกายภาพและเป้าหมาย" : "Physical specifications & engineering targets") + '</h3><ul>' + specs + '</ul></section>' : '') +
          '<div class="pui89pd-grid">' + sectionHtml + '</div>' +
          '<footer class="pui89pd-footer"><a href="' + esc(data.repository_url) + '" target="_blank" rel="noopener noreferrer">' + esc(labels.repo) + ' ↗</a>' +
          '<span>' + esc(data.product_id) + ' · ' + esc(data.schema_version || "2.0") + '</span></footer>' +
        '</section>';
    })
    .catch((error) => {
      console.error("PUI89 Product Detail v2:", error);
      root.innerHTML = '<p class="pui89pd-error" role="alert">' + esc(labels.error) + '</p>';
    });
})();
