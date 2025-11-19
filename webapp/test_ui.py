import os
import subprocess
import sys
import shutil
import socket
from pathlib import Path


def _find_npx():
    # On Windows, npx is typically npx.cmd
    candidates = ["npx", "npx.cmd", "npx.exe"] if os.name == "nt" else ["npx"]
    for c in candidates:
        path = shutil.which(c)
        if path:
            return path
    return None


def test_playwright_suite():
    """Delegates to the existing Playwright (Node) test suite."""
    root = Path(__file__).parent
    npx = _find_npx()
    if not npx:
        pytest.skip("npx not found; install Node.js to run Playwright tests via pytest")

    def port_open(host: str, port: int) -> bool:
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
                s.settimeout(0.5)
                return s.connect_ex((host, port)) == 0
        except OSError:
            return False

    # If port 3000 is already in use, instruct Playwright to reuse the server
    config_arg = "--config=playwright.reuse.config.js" if port_open("127.0.0.1", 3000) else ""
    cmd = [npx, "playwright", "test", "--reporter=line"]
    if config_arg:
        cmd.append(config_arg)
    result = subprocess.run(cmd, cwd=root, check=False)
    assert result.returncode == 0, f"Playwright tests failed with exit code {result.returncode}"
