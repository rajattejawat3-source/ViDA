# Growth Leader verification 4, batch 5: EN 16931 field codes (30 November 2026)

Scope: independent re-check of docs/research-round-8-batch5.md. It covers 27 codes in 17 requirement groups, in src/engine.js lines 133 to 151 (COO audit extra row "engine-bt").

## Method

### New official source (O)

**Orden HAC/1028/2026** (BOE-A-2026-20587, BOE no. 247 of 5 Oct 2026). I opened it on boe.es in batch 1; the copy is in `scratchpad/gv4/nat/orden.txt`.

- Its annex reproduces the EN 16931 semantic model as the Spanish B2B core usage specification. Each business term (BT) and business group (BG) is listed with its number, Spanish name, cardinality and UBL path.
- The specification identifier it sets is "urn:cen.eu:en16931:**2026**#conformant#urn:aeat.e…". So this checks the codes against the **2026 edition** of EN 16931-1. Research's sources described the 2017 model.
- It is a national CIUS: Spain sets its own cardinalities, so only the code numbers and term names are used here.
- URL: https://www.boe.es/buscar/act.php?id=BOE-A-2026-20587

### Also opened (O)

- **Commission CIUS PDF**, EINV-CE-CIUS-1.0.0 (ec.europa.eu): confirms BT-1, BT-24 and BT-115.
- **BMF letter of 15 Oct 2026 on the mandatory e-invoice** (bundesfinanzministerium.de): names only BT-22 and BT-113, so it is of no use here.

### Not reachable

github.com, xeinkauf.de and docs.peppol.eu were not reachable today (curl 000 or proxy refusal). I did not work around this.

All checks are dated 2026-11-30.

## Counts

**27 codes:** 27 CLEARED and 0 not found.
- **26 are type O** (Orden HAC/1028/2026 annex). Research's 14 "NOT FOUND" codes are all among them.
- **1 is type S**: BT-72, which is not in the Spanish annex. It rests on Research's extract of the German federal mapping.

**17 groups:** all can be set to `codeVerified: true`.

## 1. Cleared items (paste-ready, src/engine.js)

**Common fields** for every group: `codeVerified: true`, `checked: '2026-11-30'`, `sourceType: 'O'` (except where marked S).

**Source:** "EN 16931 semantic model as reproduced in Orden HAC/1028/2026, annex (BOE-A-2026-20587), specification identifier urn:cen.eu:en16931:2026".

| Group (engine key) | Codes | Annex wording (quote) | Type |
|---|---|---|---|
| number | BT-1 | "BT-1 … Serie y número de la factura"; also Commission CIUS: "Invoice number (BT-1) …" | O |
| issueDate | BT-2 | "BT-2 … Fecha de expedición de la factura" | O |
| supplyDate | BT-72 | Not in the Spanish annex. BT-72 "Actual delivery date" in BG-13 (German federal § 14 UStG mapping, Research extract) | **S** |
| seller | BT-27, BG-5 | "BT-27 … Nombre o razón social del vendedor"; "BG-5 … DIRECCIÓN POSTAL DEL VENDEDOR" | O |
| sellerVat | BT-31 | "BT-31 … Número de identificación fiscal a efectos de IVA del vendedor" | O |
| buyer | BT-44, BG-8 | "BT-44 … Nombre del comprador"; "BG-8 … DIRECCIÓN POSTAL DEL COMPRADOR" | O |
| buyerVat | BT-48 | BT-48 is the buyer VAT identifier (UBL path …/AccountingCustomerParty/…/PartyTaxScheme) | O |
| lines | BT-129, BT-153 | "BT-129 … Cantidad facturada"; "BT-153 … Nombre de artículo" | O |
| price | BT-146 | "BT-146 … Precio neto del artículo: Precio de un artículo, excluido el IVA, una vez minorado por el descuento" | O |
| rate | BT-119, BT-152 | "BT-119 … Tipo de IVA por categoría"; "BT-152 … Tipo impositivo de IVA del artículo facturado" | O |
| taxable | BT-116 | "BT-116 … Base imponible por categoría de IVA" | O |
| vatAmount | BT-117, BT-110 | "BT-117 … Cuota tributaria por categoría de IVA"; "BT-110 … Cuota total del IVA de la factura" | O |
| exemption | BT-120, BT-121 | "BT-120 … Razón de exención"; "BT-121 … Código de razón de exención" | O |
| spec | BT-24, BT-3, BT-5 | "BT-24 … Identificador de especificación"; "BT-3 … Código de tipo de factura"; "BT-5 … Código de moneda de la factura" | O |
| totals | BT-109, BT-110, BT-112, BT-115 | "BT-109 … Importe total de la factura sin IVA"; "BT-110 … Cuota total del IVA"; "BT-112 … Importe total de la factura con IVA"; "BT-115 … Total a pagar" | O |
| payment | BT-81, BT-84 | "BT-81 … Código de tipo de medios de pago"; "BT-84 … Identificador de la cuenta de pago" | O |

## 2. Parts not found or rejected

None of the 27 codes. Two cautions:
1. **BT-72 rests on S only.** If you want everything type O, mark BT-72 `codeVerified: false` ("not yet checked") until an official copy of the model is opened.
2. **The cardinalities differ between sources.** Spain marks BT-31 as 0..1, and BT-48 applies only in some cases. The app shows codes, not cardinalities, so nothing changes.

## 3. Wording corrections

1. Update the engine.js comment "every code is shown 'not yet checked'" (D201) once the flags are set.
2. The source label should name the 2026 edition: "EN 16931-1:2026 semantic model (as reproduced in the Spanish B2B specification, Orden HAC/1028/2026)".
3. Optional: name the spec group's identifier. Today's Commission CIUS uses "urn:cen.eu:en16931:2017#compliant#…"; the 2026 model uses "…:2026#conformant#…". The sample invoice should not hard-code the 2017 value without saying so.
