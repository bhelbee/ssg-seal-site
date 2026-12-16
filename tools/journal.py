# Leaders Journal generator. Run by tools/build.py (shares its page() helper).
#
# Articles live in journal/posts/ as plain text files named YYYY-MM-DD-short-title.md:
#
#   ---
#   title: The first 30 days with a new team
#   tag: Leadership
#   summary: One or two sentences for the article card and link previews.
#   author: SSG Shelby Seale        (optional; this is the default)
#   draft: true                     (optional; drafts are not published)
#   ---
#   Article text. Leave a blank line between paragraphs.
#   ## A heading
#   > A pull quote
#   - a bullet
#   **bold**, *italic*, [link text](https://example.com)
import html as _html, re as _re, datetime as _dt

J_DEFAULT_AUTHOR = 'SSG Shelby Seale'
J_TAGS = ['Leadership', 'Counseling', 'Training', 'Army life', 'Book notes']
J_SITE = 'https://ssgseale.com'
J_DIR = os.path.join(ROOT, 'journal', 'posts')


def j_inline(t):
    t = _html.escape(t, quote=False)
    t = _re.sub(r'\[([^\]]+)\]\((https?://[^)\s]+|/[^)\s]*)\)', lambda m: '<a href="%s">%s</a>' % (m.group(2).replace('"', '%22'), m.group(1)), t)
    t = _re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', t)
    t = _re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?!\w)', r'<em>\1</em>', t)
    t = _re.sub(r'(?<!\w)_(?!\s)(.+?)(?<!\s)_(?!\w)', r'<em>\1</em>', t)
    return t


def j_markdown(text):
    out, para, lst, quote = [], [], [], []
    def flush():
        if para: out.append('<p>' + j_inline(' '.join(para)) + '</p>'); para.clear()
        if lst: out.append('<ul>' + ''.join('<li>' + j_inline(i) + '</li>' for i in lst) + '</ul>'); lst.clear()
        if quote: out.append('<blockquote>' + j_inline(' '.join(quote)) + '</blockquote>'); quote.clear()
    for raw in text.replace('\r\n', '\n').split('\n'):
        line = raw.strip()
        if not line:
            flush(); continue
        m = _re.match(r'^(#{1,3})\s+(.*)', line)
        if m:
            flush(); lvl = min(len(m.group(1)) + 1, 3)
            out.append('<h%d>%s</h%d>' % (lvl, j_inline(m.group(2)), lvl)); continue
        if line.startswith('>'):
            if para or lst: flush()
            quote.append(line.lstrip('> ').strip()); continue
        m = _re.match(r'^[-*]\s+(.*)', line)
        if m:
            if para or quote: flush()
            lst.append(m.group(1)); continue
        if line in ('---', '***'):
            flush(); out.append('<hr>'); continue
        if lst or quote: flush()
        para.append(line)
    flush()
    return '\n'.join(out)


def j_load():
    posts = []
    if not os.path.isdir(J_DIR):
        return posts
    for fn in sorted(os.listdir(J_DIR)):
        if not fn.endswith('.md') or fn.startswith('_'):
            continue
        m = _re.match(r'^(\d{4}-\d{2}-\d{2})-(.+)\.md$', fn)
        if not m:
            print('journal: skipped %s (name it YYYY-MM-DD-short-title.md)' % fn); continue
        raw = open(os.path.join(J_DIR, fn), encoding='utf-8').read()
        meta, body = {}, raw
        fm = _re.match(r'^---\s*\n(.*?)\n---\s*\n?(.*)$', raw, _re.S)
        if fm:
            body = fm.group(2)
            for ln in fm.group(1).split('\n'):
                if ':' in ln:
                    k, v = ln.split(':', 1); meta[k.strip().lower()] = v.strip().strip('"').strip("'")
        if meta.get('draft', '').lower() in ('true', 'yes') and not os.environ.get('JOURNAL_DRAFTS'):
            continue
        slug = _re.sub(r'[^a-z0-9]+', '-', m.group(2).lower()).strip('-')
        words = len(_re.findall(r'\w+', body))
        tag = meta.get('tag', 'Leadership')
        posts.append({
            'date': m.group(1), 'slug': slug, 'file': fn,
            'title': meta.get('title') or m.group(2).replace('-', ' ').capitalize(),
            'tag': tag, 'tagid': _re.sub(r'[^a-z0-9]+', '-', tag.lower()).strip('-'),
            'summary': meta.get('summary', ''),
            'author': meta.get('author') or J_DEFAULT_AUTHOR,
            'mins': max(1, -(-words // 200)),
            'html': j_markdown(body),
        })
    posts.sort(key=lambda p: (p['date'], p['file']), reverse=True)
    return posts


def j_nice(d):
    return _dt.date.fromisoformat(d).strftime('%b %-d, %Y')


def j_og_image(post):
    """Per-article 1200x630 link preview image. Needs Pillow; falls back to the site card."""
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        return '/assets/og-card.png'
    rel = '/journal/%s/og.png' % post['slug']
    fonts = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts')
    W, H = 1200, 630
    im = Image.new('RGB', (W, H), '#FAF8F4')
    d = ImageDraw.Draw(im)
    badge = Image.open(os.path.join(ROOT, 'assets', 'ssg-seale-badge.png')).convert('RGBA').resize((260, 260))
    im.paste(badge, (860, 70), badge)
    tagf = ImageFont.truetype(os.path.join(fonts, 'Inter-Medium.otf'), 30)
    d.text((80, 90), ('LEADERS JOURNAL  ·  ' + post['tag']).upper(), font=tagf, fill='#A8432F')
    size = 76
    while True:
        tf = ImageFont.truetype(os.path.join(fonts, 'SpaceGrotesk-Bold.ttf'), size)
        lines, cur = [], ''
        for w in post['title'].split():
            t = (cur + ' ' + w).strip()
            if d.textlength(t, font=tf) <= 740: cur = t
            else: lines.append(cur); cur = w
        lines.append(cur)
        if len(lines) <= 4 or size <= 48: break
        size -= 6
    y = 160
    for ln in lines[:5]:
        d.text((80, y), ln, font=tf, fill='#1F2430'); y += int(size * 1.15)
    sf = ImageFont.truetype(os.path.join(fonts, 'Inter-Medium.otf'), 30)
    d.text((80, 540), post['author'] + '  ·  ssgseale.com/journal', font=sf, fill='#4A4F5C')
    d.rectangle([0, H - 18, W, H], fill='#1F2430')
    out = os.path.join(ROOT, rel.lstrip('/'))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, optimize=True)
    return rel


def j_card(p, featured=False):
    meta = '<div class="j-meta"><span>%s</span><span>·</span><span>%d min read</span></div>' % (j_nice(p['date']), p['mins'])
    if featured:
        return ('<article class="j-feat" data-tag="%s"><span class="j-tag">%s · Latest</span><h2><a href="/journal/%s/">%s</a></h2><p>%s</p>%s'
                '<a class="j-read" href="/journal/%s/" aria-hidden="true" tabindex="-1">Read the article →</a></article>') % (
            p['tagid'], _html.escape(p['tag']), p['slug'], _html.escape(p['title']), _html.escape(p['summary']), meta, p['slug'])
    return '<article class="j-post" data-tag="%s"><span class="j-tag">%s</span><h3><a href="/journal/%s/">%s</a></h3><p>%s</p>%s</article>' % (
        p['tagid'], _html.escape(p['tag']), p['slug'], _html.escape(p['title']), _html.escape(p['summary']), meta)


J_POSTS = j_load()
# Remove pages for articles that were deleted, renamed or turned back into drafts.
import shutil as _shutil
_jroot = os.path.join(ROOT, 'journal')
if os.path.isdir(_jroot):
    _live = {p['slug'] for p in J_POSTS}
    for _d in os.listdir(_jroot):
        if _d != 'posts' and os.path.isdir(os.path.join(_jroot, _d)) and _d not in _live:
            _shutil.rmtree(os.path.join(_jroot, _d))
_tags_used = [t for t in J_TAGS if any(p['tag'] == t for p in J_POSTS)] + sorted({p['tag'] for p in J_POSTS} - set(J_TAGS))
_chips = '<div class="j-tags no-print" role="group" aria-label="Filter by topic"><button type="button" data-filter="all" aria-pressed="true">All</button>' + ''.join(
    '<button type="button" data-filter="%s" aria-pressed="false">%s</button>' % (_re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-'), _html.escape(t)) for t in _tags_used) + '</div>'
if J_POSTS:
    _list = _chips + j_card(J_POSTS[0], True) + '<div class="j-posts">' + ''.join(j_card(p) for p in J_POSTS[1:]) + '</div>'
else:
    _list = '<div class="j-empty"><h2>First article coming soon</h2><p class="muted">Check back shortly, or follow along with the <a href="/journal/feed.xml">RSS feed</a>.</p></div>'

page('journal/index.html', 'Leaders Journal | SSG Seale',
 'Short articles on leadership, counseling, training and Army life.', '''
<main class="wrap j-main">
  <div class="j-head">
    <img src="/assets/ssg-seale-badge-600.png" alt="" width="96" height="96">
    <div><p class="eyebrow">Leaders Journal</p><h1>Notes on leading Soldiers</h1><p class="muted">Short articles on leadership, counseling, training and Army life. New posts when I have something worth saying.</p></div>
  </div>
''' + _list + '''
  <p class="note"><a href="/journal/feed.xml">RSS feed</a> · Follow new articles in any feed reader.</p>
</main>
<script>
document.querySelectorAll('.j-tags button').forEach(function (b) {
  b.addEventListener('click', function () {
    var f = b.getAttribute('data-filter');
    document.querySelectorAll('.j-tags button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    document.querySelectorAll('[data-tag]').forEach(function (a) { a.hidden = f !== 'all' && a.getAttribute('data-tag') !== f; });
  });
});
</script>
''', current='/journal/', extra_head='<link rel="alternate" type="application/rss+xml" title="Leaders Journal" href="/journal/feed.xml">')

for i, p in enumerate(J_POSTS):
    og = j_og_image(p)
    more = [q for q in J_POSTS if q is not p][:2]
    more_html = ''.join(j_card(q) for q in more)
    page('journal/%s/index.html' % p['slug'], '%s | Leaders Journal' % p['title'], _html.escape(p['summary'] or p['title']), '''
<main class="j-art-wrap">
<article class="j-art">
  <a class="j-back no-print" href="/journal/">← Leaders Journal</a>
  <span class="j-tag">%s</span>
  <h1>%s</h1>
  <div class="j-byline"><img src="/assets/ssg-seale-badge-600.png" alt="" width="44" height="44"><div><b>%s</b><span class="j-meta">%s · %d min read</span></div></div>
  <div class="j-body">%s</div>
  <div class="j-share no-print"><button type="button" class="btn btn-primary" id="j-share">Share this article</button><a class="btn btn-outline" href="/journal/">More from the Journal</a></div>
</article>
%s
</main>
<script>
document.getElementById('j-share').addEventListener('click', function () {
  var d = { title: document.title, url: location.href };
  if (navigator.share) { navigator.share(d).catch(function () {}); return; }
  if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { document.getElementById('j-share').textContent = 'Link copied'; });
});
</script>
''' % (_html.escape(p['tag']), _html.escape(p['title']), _html.escape(p['author']), j_nice(p['date']), p['mins'], p['html'],
       ('<section class="j-more no-print"><h2>Keep reading</h2><div class="j-posts">%s</div></section>' % more_html) if more else ''),
        current='/journal/', og_image=og, og_type='article')

# RSS feed
_items = ''.join('''  <item>
    <title>%s</title>
    <link>%s/journal/%s/</link>
    <guid>%s/journal/%s/</guid>
    <pubDate>%s</pubDate>
    <category>%s</category>
    <description>%s</description>
  </item>
''' % (_html.escape(p['title']), J_SITE, p['slug'], J_SITE, p['slug'],
       _dt.datetime.fromisoformat(p['date'] + 'T12:00:00').strftime('%a, %d %b %Y 12:00:00 -0500'),
       _html.escape(p['tag']), _html.escape(p['summary'])) for p in J_POSTS[:30])
os.makedirs(os.path.join(ROOT, 'journal'), exist_ok=True)
open(os.path.join(ROOT, 'journal', 'feed.xml'), 'w', encoding='utf-8').write('''<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Leaders Journal | SSG Seale</title>
  <link>%s/journal/</link>
  <description>Short articles on leadership, counseling, training and Army life.</description>
  <language>en-us</language>
%s</channel>
</rss>
''' % (J_SITE, _items))
print('journal: %d article(s)' % len(J_POSTS))
