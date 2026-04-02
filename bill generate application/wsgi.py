import sys
import os

# ✅ FIX: Add correct project path
path = '/home/kingenosej/College-Fee-Managemet-Sysytem-'
if path not in sys.path:
    sys.path.insert(0, path)

os.environ['FLASK_DEBUG'] = 'False'

from app import app as application