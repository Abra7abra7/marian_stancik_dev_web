#!/usr/bin/env python3
"""Monthly Cloudflare Web Analytics email report for marianstancik.dev.

Queries the Cloudflare GraphQL Analytics API (stdlib only, zero pip deps) for:
  - Cookieless Web Analytics (RUM): pageviews, visits, top pages, referrers, countries, devices
  - Core Web Vitals (p75): LCP, INP, CLS with Google rating thresholds
  - Zone HTTP traffic supplement: requests, edge pageviews, bandwidth, cache ratio, sum of daily uniques

Sends a clean Slovak HTML + plain-text summary via Resend EU API.

Required env vars (live mode):
  - CLOUDFLARE_API_TOKEN  (Account Analytics: Read + Zone Analytics: Read)
  - RESEND_API_KEY        (Resend API key)

Optional env vars:
  - CLOUDFLARE_ACCOUNT_ID (default: ff00597494cd9f2b2347c45a18b823ff)
  - CLOUDFLARE_SITE_TAG   (default: ccc69081b2bf44b5990827c1a050792e)
  - CLOUDFLARE_ZONE_ID    (default: 518c23813dd5c50c9cd6853b9ad5d4df)
  - REPORT_EMAIL          (default: marianstancik@agentmail.to)
  - EMAIL_FROM            (default: Marian Stancik <info@marianstancik.dev>)
"""
import argparse
import calendar
import datetime
import html
import json
import os
import sys
import urllib.error
import urllib.request

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

DEFAULT_ACCOUNT_ID = "ff00597494cd9f2b2347c45a18b823ff"
DEFAULT_SITE_TAG = "ccc69081b2bf44b5990827c1a050792e"
DEFAULT_ZONE_ID = "518c23813dd5c50c9cd6853b9ad5d4df"
DEFAULT_REPORT_EMAIL = "marianstancik@agentmail.to"
DEFAULT_EMAIL_FROM = "Marian Stancik <info@marianstancik.dev>"

SK_MONTHS = [
    "január", "február", "marec", "apríl", "máj", "jún",
    "júl", "august", "september", "október", "november", "december",
]

GRAPHQL_QUERY = """
query MonthlyAnalytics(
  $accountTag: String!
  $siteTag: String!
  $zoneTag: String!
  $start: Time!
  $end: Time!
  $startDate: Date!
  $endDate: Date!
) {
  viewer {
    accounts(filter: { accountTag: $accountTag }) {
      totals: rumPageloadEventsAdaptiveGroups(
        limit: 1
        filter: { siteTag: $siteTag, datetime_geq: $start, datetime_leq: $end, bot: 0 }
      ) {
        count
        sum { visits }
      }
      topPages: rumPageloadEventsAdaptiveGroups(
        limit: 15
        filter: { siteTag: $siteTag, datetime_geq: $start, datetime_leq: $end, bot: 0 }
        orderBy: [count_DESC]
      ) {
        count
        sum { visits }
        dimensions { requestPath }
      }
      topReferers: rumPageloadEventsAdaptiveGroups(
        limit: 10
        filter: { siteTag: $siteTag, datetime_geq: $start, datetime_leq: $end, bot: 0 }
        orderBy: [sum_visits_DESC]
      ) {
        count
        sum { visits }
        dimensions { refererHost }
      }
      topCountries: rumPageloadEventsAdaptiveGroups(
        limit: 10
        filter: { siteTag: $siteTag, datetime_geq: $start, datetime_leq: $end, bot: 0 }
        orderBy: [sum_visits_DESC]
      ) {
        count
        sum { visits }
        dimensions { countryName }
      }
      devices: rumPageloadEventsAdaptiveGroups(
        limit: 5
        filter: { siteTag: $siteTag, datetime_geq: $start, datetime_leq: $end, bot: 0 }
        orderBy: [sum_visits_DESC]
      ) {
        count
        sum { visits }
        dimensions { deviceType }
      }
      vitals: rumWebVitalsEventsAdaptiveGroups(
        limit: 1
        filter: { siteTag: $siteTag, datetime_geq: $start, datetime_leq: $end, bot: 0 }
      ) {
        count
        quantiles {
          largestContentfulPaintP75
          interactionToNextPaintP75
          cumulativeLayoutShiftP75
        }
      }
    }
    zones(filter: { zoneTag: $zoneTag }) {
      httpDaily: httpRequests1dGroups(
        limit: 31
        filter: { date_geq: $startDate, date_leq: $endDate }
      ) {
        sum { requests pageViews bytes cachedRequests }
        uniq { uniques }
      }
    }
  }
}
"""


def resolve_month(month_arg=None):
    today = datetime.datetime.now(datetime.timezone.utc).date()
    if month_arg:
        year, month = map(int, month_arg.split("-", 1))
        if not (1 <= month <= 12):
            raise ValueError(f"Invalid month: {month_arg}")
    elif today.day >= 28:
        year, month = today.year, today.month
    else:
        first = today.replace(day=1)
        prev = first - datetime.timedelta(days=1)
        year, month = prev.year, prev.month

    last_day = calendar.monthrange(year, month)[1]
    start_date = f"{year:04d}-{month:02d}-01"
    end_date = f"{year:04d}-{month:02d}-{last_day:02d}"
    return {
        "year": year,
        "month": month,
        "label": f"{SK_MONTHS[month - 1]} {year}",
        "iso": f"{year:04d}-{month:02d}",
        "start_date": start_date,
        "end_date": end_date,
        "start_time": f"{start_date}T00:00:00Z",
        "end_time": f"{end_date}T23:59:59Z",
    }


def fetch_cloudflare_analytics(token, account_id, site_tag, zone_id, period):
    payload = json.dumps({
        "query": GRAPHQL_QUERY,
        "variables": {
            "accountTag": account_id,
            "siteTag": site_tag,
            "zoneTag": zone_id,
            "start": period["start_time"],
            "end": period["end_time"],
            "startDate": period["start_date"],
            "endDate": period["end_date"],
        },
    }).encode("utf-8")
    req = urllib.request.Request(
        "https://api.cloudflare.com/client/v4/graphql",
        data=payload,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "User-Agent": "marianstancik-monthly-analytics/1.0",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    if data.get("errors"):
        raise RuntimeError(f"Cloudflare GraphQL errors: {data['errors']}")
    return data


def mock_analytics_data():
    return {
        "data": {
            "viewer": {
                "accounts": [{
                    "totals": [{"count": 1420, "sum": {"visits": 890}}],
                    "topPages": [
                        {"count": 410, "sum": {"visits": 320}, "dimensions": {"requestPath": "/en/"}},
                        {"count": 285, "sum": {"visits": 210}, "dimensions": {"requestPath": "/sk/"}},
                        {"count": 160, "sum": {"visits": 115}, "dimensions": {"requestPath": "/en/tools/prompt-library"}},
                        {"count": 120, "sum": {"visits": 95}, "dimensions": {"requestPath": "/en/blog/"}},
                    ],
                    "topReferers": [
                        {"count": 520, "sum": {"visits": 380}, "dimensions": {"refererHost": ""}},
                        {"count": 240, "sum": {"visits": 180}, "dimensions": {"refererHost": "www.google.com"}},
                        {"count": 90, "sum": {"visits": 65}, "dimensions": {"refererHost": "t.co"}},
                    ],
                    "topCountries": [
                        {"count": 560, "sum": {"visits": 350}, "dimensions": {"countryName": "SK"}},
                        {"count": 210, "sum": {"visits": 140}, "dimensions": {"countryName": "CZ"}},
                        {"count": 195, "sum": {"visits": 135}, "dimensions": {"countryName": "US"}},
                    ],
                    "devices": [
                        {"count": 880, "sum": {"visits": 540}, "dimensions": {"deviceType": "desktop"}},
                        {"count": 510, "sum": {"visits": 330}, "dimensions": {"deviceType": "mobile"}},
                        {"count": 30, "sum": {"visits": 20}, "dimensions": {"deviceType": "tablet"}},
                    ],
                    "vitals": [{
                        "count": 312,
                        "quantiles": {
                            "largestContentfulPaintP75": 1180,
                            "interactionToNextPaintP75": 64,
                            "cumulativeLayoutShiftP75": 0.02,
                        },
                    }],
                }],
                "zones": [{
                    "httpDaily": [{
                        "sum": {"requests": 54880, "pageViews": 21862, "bytes": 382243976, "cachedRequests": 14200},
                        "uniq": {"uniques": 7289},
                    }],
                }],
            }
        }
    }


def rate_vital(value, good_max, poor_min):
    if value is None:
        return "bez dát"
    if value <= good_max:
        return "Dobré"
    if value < poor_min:
        return "Treba zlepšiť"
    return "Slabé"


def fmt_int(n):
    return f"{int(n or 0):,}".replace(",", " ")


def fmt_bytes(b):
    b = float(b or 0)
    for unit in ("B", "KB", "MB", "GB"):
        if b < 1024 or unit == "GB":
            return f"{b:.1f} {unit}" if unit != "B" else f"{int(b)} B"
        b /= 1024


def summarize(raw):
    viewer = raw.get("data", {}).get("viewer", {})
    acc = (viewer.get("accounts") or [{}])[0]
    zone = (viewer.get("zones") or [{}])[0]

    totals = (acc.get("totals") or [{}])[0]
    rum_pageviews = int(totals.get("count") or 0)
    rum_visits = int((totals.get("sum") or {}).get("visits") or 0)

    vitals_row = (acc.get("vitals") or [{}])[0]
    vitals_count = int(vitals_row.get("count") or 0)
    q = vitals_row.get("quantiles") or {}

    http_rows = zone.get("httpDaily") or []
    http_requests = sum(int((r.get("sum") or {}).get("requests") or 0) for r in http_rows)
    http_pageviews = sum(int((r.get("sum") or {}).get("pageViews") or 0) for r in http_rows)
    http_bytes = sum(int((r.get("sum") or {}).get("bytes") or 0) for r in http_rows)
    http_cached = sum(int((r.get("sum") or {}).get("cachedRequests") or 0) for r in http_rows)
    http_daily_uniques_sum = sum(int((r.get("uniq") or {}).get("uniques") or 0) for r in http_rows)
    cache_ratio = (http_cached / http_requests * 100.0) if http_requests > 0 else 0.0

    def norm_rows(rows, dim_key, empty_label):
        out = []
        for r in rows or []:
            label = (r.get("dimensions") or {}).get(dim_key) or empty_label
            out.append({
                "label": str(label),
                "pageviews": int(r.get("count") or 0),
                "visits": int((r.get("sum") or {}).get("visits") or 0),
            })
        return out

    return {
        "rum_pageviews": rum_pageviews,
        "rum_visits": rum_visits,
        "top_pages": norm_rows(acc.get("topPages"), "requestPath", "/"),
        "top_referers": norm_rows(acc.get("topReferers"), "refererHost", "(priama návšteva)"),
        "top_countries": norm_rows(acc.get("topCountries"), "countryName", "N/A"),
        "devices": norm_rows(acc.get("devices"), "deviceType", "unknown"),
        "vitals_count": vitals_count,
        "lcp_p75": q.get("largestContentfulPaintP75"),
        "inp_p75": q.get("interactionToNextPaintP75"),
        "cls_p75": q.get("cumulativeLayoutShiftP75"),
        "http_requests": http_requests,
        "http_pageviews": http_pageviews,
        "http_bytes": http_bytes,
        "http_cache_ratio": cache_ratio,
        "http_daily_uniques_sum": http_daily_uniques_sum,
    }


def render_text(period, s):
    lines = [
        f"Mesačný prehľad návštevnosti — www.marianstancik.dev ({period['label']})",
        f"Obdobie: {period['start_date']} až {period['end_date']} (UTC)",
        "",
        "=== Cloudflare Web Analytics (bez cookies, ľudia bez botov) ===",
        f"Návštevy (visits): {fmt_int(s['rum_visits'])}",
        f"Zobrazenia stránok (pageviews): {fmt_int(s['rum_pageviews'])}",
    ]
    if s["rum_visits"] == 0 and s["rum_pageviews"] == 0:
        lines.append("(Poznámka: v tomto období ešte nie sú RUM beacon dáta — po nasadení nového beaconu nabehnú.)")

    lines.append("")
    lines.append("=== Core Web Vitals (p75) ===")
    if s["vitals_count"] > 0:
        lines.append(f"LCP: {s['lcp_p75']:.0f} ms ({rate_vital(s['lcp_p75'], 2500, 4000)})" if s["lcp_p75"] is not None else "LCP: bez dát")
        lines.append(f"INP: {s['inp_p75']:.0f} ms ({rate_vital(s['inp_p75'], 200, 500)})" if s["inp_p75"] is not None else "INP: bez dát")
        lines.append(f"CLS: {s['cls_p75']:.3f} ({rate_vital(s['cls_p75'], 0.1, 0.25)})" if s["cls_p75"] is not None else "CLS: bez dát")
    else:
        lines.append("Zatiaľ bez vzorky Web Vitals.")

    for title, key in [
        ("Top stránky", "top_pages"),
        ("Zdroje návštevnosti (referrers)", "top_referers"),
        ("Top krajiny", "top_countries"),
        ("Zariadenia", "devices"),
    ]:
        lines.append("")
        lines.append(f"=== {title} ===")
        rows = s[key]
        if not rows:
            lines.append("— bez dát —")
        else:
            for r in rows:
                lines.append(f"- {r['label']}: {fmt_int(r['visits'])} návštev / {fmt_int(r['pageviews'])} zobrazení")

    lines.extend([
        "",
        "=== Edge / DNS prevádzka (vrátane botov a crawlerov) ===",
        f"Požiadavky (requests): {fmt_int(s['http_requests'])}",
        f"Pageviews na edge: {fmt_int(s['http_pageviews'])}",
        f"Súčet denných unikátov: {fmt_int(s['http_daily_uniques_sum'])}",
        f"Prenesené dáta: {fmt_bytes(s['http_bytes'])} | Cache hit: {s['http_cache_ratio']:.1f} %",
        "",
        "Dashboard: https://dash.cloudflare.com",
        "(EU AI Act čl. 50: Automaticky generovaný mesačný súhrn agregovaných štatistík bez osobných údajov.)",
    ])
    return "\n".join(lines)


def _html_table(title, rows):
    if not rows:
        body = '<tr><td colspan="3" style="padding:8px 10px;color:#98A9C0;">Bez dát za toto obdobie.</td></tr>'
    else:
        body = "".join(
            f'<tr>'
            f'<td style="padding:7px 10px;border-bottom:1px solid rgba(148,174,206,0.14);color:#F4F7FB;font-size:13px;">{html.escape(r["label"])}</td>'
            f'<td style="padding:7px 10px;border-bottom:1px solid rgba(148,174,206,0.14);color:#D1B27F;text-align:right;font-size:13px;">{fmt_int(r["visits"])}</td>'
            f'<td style="padding:7px 10px;border-bottom:1px solid rgba(148,174,206,0.14);color:#98A9C0;text-align:right;font-size:13px;">{fmt_int(r["pageviews"])}</td>'
            f'</tr>'
            for r in rows
        )
    return (
        f'<h3 style="margin:22px 0 8px;color:#B79970;font-size:15px;">{html.escape(title)}</h3>'
        f'<table style="width:100%;border-collapse:collapse;background:#131D2C;border-radius:8px;overflow:hidden;">'
        f'<thead><tr>'
        f'<th style="padding:8px 10px;text-align:left;color:#98A9C0;font-size:11px;text-transform:uppercase;border-bottom:1px solid rgba(183,153,112,0.35);">Položka</th>'
        f'<th style="padding:8px 10px;text-align:right;color:#98A9C0;font-size:11px;text-transform:uppercase;border-bottom:1px solid rgba(183,153,112,0.35);">Návštevy</th>'
        f'<th style="padding:8px 10px;text-align:right;color:#98A9C0;font-size:11px;text-transform:uppercase;border-bottom:1px solid rgba(183,153,112,0.35);">Zobrazenia</th>'
        f'</tr></thead><tbody>{body}</tbody></table>'
    )


def render_html(period, s):
    lcp = f"{s['lcp_p75']:.0f} ms · {rate_vital(s['lcp_p75'], 2500, 4000)}" if s["lcp_p75"] is not None else "bez dát"
    inp = f"{s['inp_p75']:.0f} ms · {rate_vital(s['inp_p75'], 200, 500)}" if s["inp_p75"] is not None else "bez dát"
    cls = f"{s['cls_p75']:.3f} · {rate_vital(s['cls_p75'], 0.1, 0.25)}" if s["cls_p75"] is not None else "bez dát"

    rum_note = ""
    if s["rum_visits"] == 0 and s["rum_pageviews"] == 0:
        rum_note = '<p style="margin:12px 0 0;font-size:12px;color:#D1B27F;">Poznámka: V tomto období ešte neboli zachytené dáta z Web Analytics beaconu; nižšie vidíš aj edge/DNS prehľad.</p>'

    return f"""<!DOCTYPE html>
<html lang="sk">
<body style="margin:0;padding:24px;background:#090F18;color:#F4F7FB;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="max-width:640px;margin:0 auto;background:#0D1520;border:1px solid rgba(183,153,112,0.35);border-radius:14px;padding:24px;">
    <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#B79970;">Cloudflare Web Analytics · bez cookies</p>
    <h1 style="margin:0 0 6px;font-size:22px;color:#F4F7FB;">Mesačný prehľad — {html.escape(period['label'])}</h1>
    <p style="margin:0 0 18px;font-size:13px;color:#98A9C0;">www.marianstancik.dev · {period['start_date']} až {period['end_date']} (UTC)</p>

    <table style="width:100%;border-collapse:separate;border-spacing:8px 0;margin:0 -8px;">
      <tr>
        <td style="width:50%;background:#131D2C;border:1px solid rgba(148,174,206,0.18);border-radius:10px;padding:14px;">
          <div style="font-size:11px;color:#98A9C0;text-transform:uppercase;">Návštevy (visits)</div>
          <div style="font-size:26px;font-weight:700;color:#D1B27F;margin-top:4px;">{fmt_int(s['rum_visits'])}</div>
        </td>
        <td style="width:50%;background:#131D2C;border:1px solid rgba(148,174,206,0.18);border-radius:10px;padding:14px;">
          <div style="font-size:11px;color:#98A9C0;text-transform:uppercase;">Zobrazenia stránok</div>
          <div style="font-size:26px;font-weight:700;color:#F4F7FB;margin-top:4px;">{fmt_int(s['rum_pageviews'])}</div>
        </td>
      </tr>
    </table>
    {rum_note}

    <h3 style="margin:22px 0 8px;color:#B79970;font-size:15px;">Core Web Vitals (p75)</h3>
    <table style="width:100%;border-collapse:collapse;background:#131D2C;border-radius:8px;overflow:hidden;">
      <tr>
        <td style="padding:10px;border-bottom:1px solid rgba(148,174,206,0.14);font-size:13px;color:#F4F7FB;"><strong>LCP</strong> (načítanie)</td>
        <td style="padding:10px;border-bottom:1px solid rgba(148,174,206,0.14);font-size:13px;color:#D1B27F;text-align:right;">{html.escape(lcp)}</td>
      </tr>
      <tr>
        <td style="padding:10px;border-bottom:1px solid rgba(148,174,206,0.14);font-size:13px;color:#F4F7FB;"><strong>INP</strong> (odozva)</td>
        <td style="padding:10px;border-bottom:1px solid rgba(148,174,206,0.14);font-size:13px;color:#D1B27F;text-align:right;">{html.escape(inp)}</td>
      </tr>
      <tr>
        <td style="padding:10px;font-size:13px;color:#F4F7FB;"><strong>CLS</strong> (stabilita)</td>
        <td style="padding:10px;font-size:13px;color:#D1B27F;text-align:right;">{html.escape(cls)}</td>
      </tr>
    </table>

    {_html_table("Top stránky", s["top_pages"])}
    {_html_table("Zdroje návštevnosti (referrers)", s["top_referers"])}
    {_html_table("Top krajiny", s["top_countries"])}
    {_html_table("Zariadenia", s["devices"])}

    <h3 style="margin:22px 0 8px;color:#B79970;font-size:15px;">Edge / DNS prevádzka (vrátane botov)</h3>
    <p style="margin:0;padding:12px 14px;background:#131D2C;border-radius:8px;font-size:13px;color:#CBD5E1;line-height:1.7;">
      Požiadavky: <strong>{fmt_int(s['http_requests'])}</strong> ·
      Pageviews na edge: <strong>{fmt_int(s['http_pageviews'])}</strong><br>
      Súčet denných unikátov: <strong>{fmt_int(s['http_daily_uniques_sum'])}</strong> ·
      Prenesené dáta: <strong>{fmt_bytes(s['http_bytes'])}</strong> ·
      Cache hit: <strong>{s['http_cache_ratio']:.1f} %</strong>
    </p>

    <p style="margin:22px 0 0;padding-top:14px;border-top:1px solid rgba(148,174,206,0.16);font-size:11px;color:#98A9C0;">
      Otvoriť prehľad v <a href="https://dash.cloudflare.com" style="color:#B79970;">Cloudflare Dashboard</a>.<br>
      EU AI Act čl. 50: Automaticky odoslaný mesačný súhrn agregovaných štatistík bez osobných údajov.
    </p>
  </div>
</body>
</html>
"""


def send_resend_email(api_key, email_from, to_email, subject, text, html_body):
    payload = json.dumps({
        "from": email_from,
        "to": [to_email],
        "subject": subject,
        "text": text,
        "html": html_body,
    }).encode("utf-8")
    req = urllib.request.Request(
        "https://api.resend.com/emails",
        data=payload,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "marianstancik-monthly-analytics/1.0",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="ignore")[:300]
        raise RuntimeError(f"Resend send failed: HTTP {e.code} {body}") from e


def main():
    ap = argparse.ArgumentParser(description="Monthly Cloudflare Web Analytics email report")
    ap.add_argument("--month", help="Target month in YYYY-MM format (default: current if day >= 28, else previous)")
    ap.add_argument("--dry-run", action="store_true", help="Print report instead of sending email")
    ap.add_argument("--mock", action="store_true", help="Use mock analytics data (no network calls)")
    args = ap.parse_args()

    period = resolve_month(args.month)
    account_id = os.getenv("CLOUDFLARE_ACCOUNT_ID") or DEFAULT_ACCOUNT_ID
    site_tag = os.getenv("CLOUDFLARE_SITE_TAG") or DEFAULT_SITE_TAG
    zone_id = os.getenv("CLOUDFLARE_ZONE_ID") or DEFAULT_ZONE_ID
    report_email = os.getenv("REPORT_EMAIL") or DEFAULT_REPORT_EMAIL
    email_from = os.getenv("EMAIL_FROM") or DEFAULT_EMAIL_FROM

    if args.mock:
        raw = mock_analytics_data()
    else:
        cf_token = os.getenv("CLOUDFLARE_API_TOKEN", "").strip()
        if not cf_token:
            raise SystemExit("ERROR: CLOUDFLARE_API_TOKEN is required (or pass --mock).")
        raw = fetch_cloudflare_analytics(cf_token, account_id, site_tag, zone_id, period)

    summary = summarize(raw)
    subject = f"Štatistiky webu marianstancik.dev — {period['label']}"
    text_body = render_text(period, summary)
    html_body = render_html(period, summary)

    if args.dry_run:
        print(f"SUBJECT: {subject}")
        print(f"TO: {report_email}")
        print("-" * 60)
        print(text_body)
        print("-" * 60)
        print(f"HTML bytes: {len(html_body.encode('utf-8'))}")
        return

    resend_key = os.getenv("RESEND_API_KEY", "").strip()
    if not resend_key:
        raise SystemExit("ERROR: RESEND_API_KEY is required to send the report email.")
    res = send_resend_email(resend_key, email_from, report_email, subject, text_body, html_body)
    print(f"Sent monthly analytics report ({period['iso']}) to {report_email} — id={res.get('id')}")


if __name__ == "__main__":
    main()
