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
    for rel in ("cloudflare", "apps-script", "images/drone", "images/ig", "scripts/agency_report.py"):
        assert not (REPO / rel).exists(), f"Decommissioned path still exists: {rel}"
