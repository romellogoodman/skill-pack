import sys
from pathlib import Path

# The export scripts import each other as top-level modules (`from common import ...`).
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "lib"))
