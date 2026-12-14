from pathlib import Path
import os
import subprocess
import sys
root = Path(__file__).resolve().parents[1]
os.chdir(root)
subprocess.run([sys.executable, "-m", "mkdocs", "build", "--strict"], check=True)
