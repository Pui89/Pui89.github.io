# PUI89 Global Product Identity & Lifecycle Traceability Standard
**Document ID:** PUI89-GPITS-STD-001 | **Version:** 1.0  
**Status:** Proposed internal engineering standard — not externally certified  
**Scope:** All six PUI89 product programmes

## 1. Purpose
Establish a persistent unique identity for every physical product unit and a controlled evidence record covering provenance, configuration, verification, maintenance, safety actions and end-of-life.

## 2. Product-family codes
| Product | Code | Example unit ID |
|---|---|---|
| Sentinel All-Terrain Inspection Robot Dog | SEN | PUI89-SEN-000001 |
| Coconut Harvest AI | CHV | PUI89-CHV-000001 |
| AI HOME | HOM | PUI89-HOM-000001 |
| AI NOMAD | NOM | PUI89-NOM-000001 |
| PUI89 AI Global SUV | SUV | PUI89-SUV-000001 |
| AI Step-Through Scooter | SCO | PUI89-SCO-000001 |

These are internal PUI89 identifiers, not GS1 GTINs, VINs, ISO-issued identifiers, regulatory approval numbers, or proof of authenticity by themselves.

## 3. Identity architecture
Each unit should have a stable Product Programme ID, a never-reused human-readable Unit ID, a unique UUID (UUIDv4 or approved equivalent), a controlled Digital Product Record keyed by both identifiers, and a QR Code or GS1 DataMatrix resolving to a stable PUI89 record URL. Do not encode credentials, secrets or personal data in the carrier. An identity is not issued until uniqueness is checked and the record is linked to the physical unit.

## 4. Minimum traceability data
- **Identity:** product code, model/revision, Unit ID, UUID, issue date and record status.
- **Origin:** legal manufacturer of record, site, country of origin, production date, lot/batch, supplier and component identifiers.
- **Configuration:** BOM revision, critical component serials/lots, hardware revision, firmware, software release, AI model/version and cryptographic digest.
- **Verification:** requirements baseline, test procedure/version, result, date, test equipment/calibration references, deviations, reviewer and evidence links.
- **Lifecycle:** installation, shipment/transfer where lawful, maintenance, repair, component replacement, software/model updates, safety incidents, recall/field actions, decommissioning and disposal.
- **Integrity:** UTC timestamp, actor/system, source record, change reason, evidence-file SHA-256 and audit reference.

Minimise personal data. Apply role-based access, retention limits, privacy controls and applicable laws. Public QR pages expose approved non-sensitive fields only.

## 5. Event and change control
Append lifecycle events; never silently overwrite history. Corrections retain prior values, reason, author, timestamp and evidence. Separate Proposed, Approved, Implemented, Tested and Validated. Missing evidence is NOT VERIFIED. Define record owners and permissions. Back up records and periodically test restoration and export.

## 6. Integrity and authenticity
Use SHA-256 to detect evidence-file changes and maintain signed or access-controlled audit records. A hash alone does not prove authorship, creation time or truth. Stronger assurance requires controlled signing keys, documented key custody, signed release manifests and revocation procedures. Never expose private keys or credentials.

## 7. International standards alignment — not certification
Assess current editions and applicability of ISO 9001 (quality management), ISO 10007 (configuration management), ISO/IEC 15459 series (unique identification subject to issuing-agency/registration rules), ISO/IEC 16022 (Data Matrix), ISO/IEC 18004 (QR Code), GS1 General Specifications and identification keys (where an authorised GS1 Company Prefix is available), and W3C Decentralized Identifiers (optional).
PUI89 must not claim ISO/IEC/GS1 compliance, registration, certification or allocation until requirements are reviewed and independently evidenced. Internal PUI89 IDs do not replace regulated identifiers such as a vehicle VIN.

## 8. Implementation gates
1. **Specified:** approve identifier format, data dictionary, ownership, privacy, retention and event schema.
2. **Implemented:** deploy a controlled register and unique-ID issuance process.
3. **Tested:** verify duplicate rejection, QR resolution, permissions, audit history, backup/restore, export and SHA-256 checks.
4. **Validated:** demonstrate the process with authorised manufacturing/repair partners and applicable regulatory requirements.
5. **Operational:** issue IDs to actual units only after physical assignment and evidence capture.

## 9. Current status
This document establishes a proposed internal standard and product-code namespace only. No physical unit IDs have been issued by this document. No live traceability database, QR labels, factory integration, independent audit, ISO/IEC certification or GS1 registration is claimed. These remain **NOT YET VERIFIED / NOT IMPLEMENTED** until evidenced.

## 10. สรุปภาษาไทย
มาตรฐานนี้กำหนดรหัสประจำกลุ่มผลิตภัณฑ์ หมายเลขประจำเครื่อง UUID และระเบียนดิจิทัลสำหรับสอบกลับตั้งแต่แหล่งผลิต ชิ้นส่วน ฮาร์ดแวร์ ซอฟต์แวร์/โมเดล AI ผลทดสอบ การซ่อมบำรุง การเรียกคืน จนถึงการปลดระวาง โดยใช้ QR Code หรือ Data Matrix เชื่อมไปยังระเบียนที่ควบคุมสิทธิ์ รหัส PUI89 เป็นรหัสภายใน ไม่ใช่ GTIN, VIN หรือรหัสที่ ISO/GS1 ออกให้ เอกสารนี้ยังไม่ใช่การรับรอง และยังไม่มีการออกหมายเลขให้เครื่องจริงหรือยืนยันว่าระบบสอบกลับทำงานแล้ว
