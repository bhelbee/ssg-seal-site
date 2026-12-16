"""Make QR codes for the shareable resource lists.

Usage: python3 tools/make-qr.py yourdomain.com
Writes assets/qr-board.svg, qr-nco.svg and qr-cyber.svg. Needs: pip install qrcode
"""
import sys, pathlib
import qrcode, qrcode.image.svg

domain = sys.argv[1].strip().rstrip('/').replace('https://', '').replace('http://', '')
out = pathlib.Path(__file__).resolve().parent.parent / 'assets'
for slug in ('board', 'nco', 'cyber'):
    img = qrcode.make(f'https://{domain}/{slug}', image_factory=qrcode.image.svg.SvgPathImage, border=2)
    img.save(out / f'qr-{slug}.svg')
    print('wrote', out / f'qr-{slug}.svg')
