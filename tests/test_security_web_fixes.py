"""Security & configuration regression tests for active marianstancik.dev codebase."""
import json
import re
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
FUNCTIONS_DIR = REPO / "functions"
SCRIPTS_DIR = REPO / "scripts"
HEADERS_FILE = REPO / "_headers"
SPEC_RULES_FILE = REPO / "speculation-rules.json"


# --- 1. No hardcoded secrets/tokens in active backend or scripts ---
SECRET_PATTERNS = [
    ("AgentMail key", r"am_us_[A-Za-z0-9_-]{10,}"),
    ("Resend key", r"re_[A-Za-z0-9_]{16,}"),
    ("Webhook secret", r"whsec_[A-Za-z0-9+/=]{16,}"),
    ("Google OAuth secret", r"GOCSPX-[A-Za-z0-9_-]{10,}"),
    ("Google refresh token", r"1//0[A-Za-z0-9_-]{20,}"),
]


def test_no_hardcoded_secrets():
    files = list(FUNCTIONS_DIR.rglob("*.js")) + list(SCRIPTS_DIR.glob("*.py")) + list(SCRIPTS_DIR.glob("*.mjs"))
    for f in files:
        src = f.read_text(encoding="utf-8", errors="ignore")
        for label, pat in SECRET_PATTERNS:
            assert not re.search(pat, src), f"{label} found in {f.relative_to(REPO)}"


# --- 2. Email sender & newsletter double opt-in invariants ---
def test_email_sender_is_resend_only():
    src = (FUNCTIONS_DIR / "api" / "_email.js").read_text(encoding="utf-8")
    assert "_gmail.js" not in src
    assert "GMAIL_" not in src
    assert "env.RESEND_API_KEY" in src
    assert not (FUNCTIONS_DIR / "api" / "_gmail.js").exists()


def test_subscribe_enforces_consent_optin_secret_and_honeypot():
    src = (FUNCTIONS_DIR / "api" / "subscribe.js").read_text(encoding="utf-8")
    assert "body.consent !== true" in src
    assert "env.OPTIN_SECRET" in src
    assert "body.hp" in src
    assert "CRM_WEBHOOK_KEY" not in src
    assert "GMAIL_" not in src
    assert "crmToSheets" not in src


def test_confirm_and_unsubscribe_use_optin_secret_only():
    for name in ("confirm.js", "unsubscribe.js"):
        src = (FUNCTIONS_DIR / "api" / name).read_text(encoding="utf-8")
        assert "env.OPTIN_SECRET" in src
        assert "CRM_WEBHOOK_KEY" not in src
        assert "GMAIL_" not in src
        assert "crypto.subtle.verify" in src


def test_resend_inbound_verifies_svix_and_guards_loops():
    src = (FUNCTIONS_DIR / "api" / "resend-inbound.js").read_text(encoding="utf-8")
    assert "verifySvixSignature" in src
    assert "300" in src  # 5-min replay window
    assert "self_sender_loop_guard" in src
    assert "timingSafeEqual" in src


# --- 3. Security headers & Speculation Rules ---
def test_security_headers_hardened():
    headers = HEADERS_FILE.read_text(encoding="utf-8")
    assert "X-Frame-Options: DENY" in headers
    assert "frame-ancestors 'none'" in headers
    assert "base-uri 'none'" in headers
    assert "Cross-Origin-Opener-Policy: same-origin" in headers
    assert "Cross-Origin-Resource-Policy: same-origin" in headers
    assert 'Speculation-Rules: "/speculation-rules.json"' in headers
    assert "Content-Type: application/speculationrules+json" in headers
    script_src = re.search(r"script-src\s+([^;]+);", headers)
    assert script_src is not None
    assert "'unsafe-inline'" not in script_src.group(1)


def test_speculation_rules_excludes_api_and_downloads():
    rules = json.loads(SPEC_RULES_FILE.read_text(encoding="utf-8"))
    assert "prerender" in rules and "prefetch" in rules
    for section in ("prerender", "prefetch"):
        raw = json.dumps(rules[section])
        assert "/api/*" in raw
        assert "/downloads/*" in raw


# --- 4. Decommissioned legacy code stays removed ---
def test_legacy_dirs_and_scripts_removed():
    for rel in (
        "cloudflare", "apps-script", "images/drone", "images/ig",
        "scripts/agency_report.py", "js/posthog.js", "js/posthog.min.js",
        "css/consent.css", "css/consent.min.css",
    ):
        assert not (REPO / rel).exists(), f"Decommissioned path still exists: {rel}"


def test_cloudflare_web_analytics_replaces_posthog():
    headers = HEADERS_FILE.read_text(encoding="utf-8")
    assert "https://static.cloudflareinsights.com" in headers
    assert "https://cloudflareinsights.com" in headers
    assert "posthog" not in headers.lower()

    for name in (
        "privacy.html", "privacy.md", "privacy-sk.html", "privacy-sk.md",
        "cookie.html", "cookie.md", "cookie-en.html", "cookie-en.md",
        "impressum.html", "impressum.md", "impressum-en.html", "impressum-en.md",
    ):
        txt = (REPO / name).read_text(encoding="utf-8")
        assert "Cloudflare Web Analytics" in txt, f"{name} missing Cloudflare Web Analytics"
        assert "posthog" not in txt.lower(), f"{name} still mentions PostHog"

    assert (REPO / ".github" / "workflows" / "monthly-analytics-report.yml").is_file()
    assert (REPO / "scripts" / "monthly_analytics_report.py").is_file()


# --- 5. Legal compliance & no personal Gmail exposure ---
def test_security_txt_and_package_no_personal_gmail():
    sec_txt = (REPO / ".well-known" / "security.txt").read_text(encoding="utf-8")
    pkg = (REPO / "package.json").read_text(encoding="utf-8")
    assert "stancikmarian8@gmail.com" not in sec_txt
    assert "stancikmarian8@gmail.com" not in pkg
    assert "info@marianstancik.dev" in sec_txt


def test_legal_docs_version_3_3_parity():
    legal_files = [
        "privacy.html", "privacy.md", "privacy-sk.html", "privacy-sk.md",
        "terms.html", "terms.md", "terms-sk.html", "terms-sk.md",
        "cookie.html", "cookie.md", "cookie-en.html", "cookie-en.md",
        "impressum.html", "impressum.md", "impressum-en.html", "impressum-en.md",
        "disclaimer.html", "disclaimer.md", "disclaimer-sk.html", "disclaimer-sk.md",
    ]
    for name in legal_files:
        txt = (REPO / name).read_text(encoding="utf-8")
        assert "3.3" in txt, f"{name} missing version 3.3"
        assert "24. decembra 2026" in txt or "24 December 2026" in txt, f"{name} missing effective date"
        if name.endswith(".html"):
            assert ".skip-link:focus" in txt, f"{name} missing styled skip-link"
            assert 'tabindex="-1"' in txt, f"{name} missing tabindex=-1 on main"

