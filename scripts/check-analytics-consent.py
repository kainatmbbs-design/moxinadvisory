"""Compatibility entry point for the current GA4 integration test."""
from pathlib import Path
import runpy
runpy.run_path(str(Path(__file__).with_name('check-ga4.py')),run_name='__main__')
