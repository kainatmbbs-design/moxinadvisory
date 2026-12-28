"""Validate generated production HTML, discovery, metadata and local destinations."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import json, xml.etree.ElementTree as ET, re
ROOT=Path(__file__).resolve().parents[1]
DIST=ROOT/'dist'
ORIGIN='https://moxinadvisory.com'
class Page(HTMLParser):
 def __init__(self,text):
  super().__init__(convert_charrefs=True);self.title='';self.in_title=False;self.h1=0;self.meta={};self.canonical=[];self.links=[];self.ids=set();self.images=[];self.schemas=[];self.in_json=False;self.buf='';self.headings=[];self.feed(text)
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.add(a['id'])
  if tag=='title':self.in_title=True
  if tag=='meta' and 'name' in a:self.meta[a['name']]=a.get('content','')
  if tag=='link' and a.get('rel')=='canonical':self.canonical.append(a.get('href'))
  if tag=='h1':self.h1+=1
  if re.fullmatch('h[1-6]',tag):self.headings.append(int(tag[1]))
  if tag=='a' and 'href' in a:self.links.append(a['href'])
  if tag=='img':self.images.append(a)
  if tag=='script' and a.get('type')=='application/ld+json':self.in_json=True;self.buf=''
 def handle_endtag(self,tag):
  if tag=='title':self.in_title=False
  if tag=='script' and self.in_json:self.schemas.append(json.loads(self.buf));self.in_json=False
 def handle_data(self,data):
  if self.in_title:self.title+=data
  if self.in_json:self.buf+=data
frame=Page((DIST/'analytics-frame/index.html').read_text())
assert 'noindex' in frame.meta.get('robots',''), 'Analytics transport must be noindex'
pages={('/'+str(f.relative_to(DIST)).replace('index.html','')):Page(f.read_text()) for f in DIST.rglob('*.html') if f.relative_to(DIST).as_posix() != 'analytics-frame/index.html'}
errors=[];warnings=[];seen_titles={};seen_descriptions={};indexable=[];links=0
for path,page in pages.items():
 def check(condition,message):
  if not condition:errors.append(f'{path}: {message}')
 check(page.h1==1,f'{page.h1} H1 headings')
 check(len(page.canonical)==1 and page.canonical[0]==ORIGIN+path,'canonical mismatch')
 check(bool(page.title),'missing title')
 check(bool(page.meta.get('description')),'missing description')
 check(page.title not in seen_titles,'duplicate title');seen_titles[page.title]=path
 desc=page.meta.get('description','');check(desc not in seen_descriptions,'duplicate description');seen_descriptions[desc]=path
 if len(page.title)>80:warnings.append(f'{path}: title {len(page.title)} characters')
 if len(desc)>165:warnings.append(f'{path}: description {len(desc)} characters')
 if 'noindex' not in page.meta.get('robots',''):indexable.append(ORIGIN+path)
 check(any('AccountingService' in schema.get('@type',[]) for schema in page.schemas),'missing accounting business schema')
 if path!='/':check(any(s.get('@type')=='BreadcrumbList' for s in page.schemas),'missing breadcrumbs schema')
 if path.startswith('/services/') and path!='/services/':check(any(s.get('@type')=='Service' for s in page.schemas),'missing service schema')
 for previous,current in zip(page.headings,page.headings[1:]):check(current<=previous+1,f'heading level jumps {previous} to {current}')
 for image in page.images:
  check('alt' in image,'image missing alternative text');check('width' in image and 'height' in image,'image dimensions missing')
 for href in page.links:
  u=urlsplit(href)
  if u.scheme and u.netloc!=urlsplit(ORIGIN).netloc:continue
  if u.scheme and u.scheme not in ['http','https']:continue
  target=u.path or path
  if not target.startswith('/'):continue
  target=unquote(target);links+=1
  if target in pages:
   if u.fragment:check(unquote(u.fragment) in pages[target].ids,f'broken fragment {href}')
  else:check((DIST/target.lstrip('/')).is_file(),f'broken local destination {href}')
sitemap=ET.parse(DIST/'sitemap.xml')
urls=[node.text for node in sitemap.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
if set(urls)!=set(indexable):errors.append('Sitemap differs from indexable pages: '+str(set(urls)^set(indexable)))
if len(urls)!=len(set(urls)):errors.append('duplicate sitemap URLs')
robots=(DIST/'robots.txt').read_text()
if 'Allow: /' not in robots or ORIGIN+'/sitemap.xml' not in robots:errors.append('production robots policy invalid')
for path in ['/404.html','/my-money-privacy/']:
 if 'noindex' not in pages[path].meta.get('robots',''):errors.append(path+' must remain noindex')
if any('googletagmanager.com/gtag/js' in f.read_text() for f in DIST.rglob('*.html') if f.relative_to(DIST).as_posix() != 'analytics-frame/index.html'):errors.append('Google loader must be isolated in the analytics transport')
if any(ORIGIN+'/analytics-frame/' == url for url in urls):errors.append('Analytics transport must not be in sitemap')
report={'pages':len(pages),'indexable_pages':len(indexable),'local_links_checked':links,'sitemap_urls':len(urls),'errors':errors,'advisories':warnings,'scope':'Generated production output; not a live Google indexing or external link check'}
(ROOT/'docs/seo/technical-validation.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2));raise SystemExit(bool(errors))
