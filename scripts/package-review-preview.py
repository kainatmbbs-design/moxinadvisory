"""Package the built review site for opening locally without Node or a web server."""
from pathlib import Path
from urllib.parse import urlsplit,urlunsplit,unquote
import base64,mimetypes,re,shutil,os,sys
ROOT=Path(__file__).resolve().parents[1]
source=ROOT/'dist'
review_dir=ROOT/(sys.argv[1] if len(sys.argv)>1 else 'docs/monthly-financial-health')
review_dir.mkdir(parents=True,exist_ok=True)
output=review_dir/'offline-preview'
if output.exists():shutil.rmtree(output)
shutil.copytree(source,output)
def embed_css(css,css_file):
 def replace(match):
  url=match.group(1).strip('"\'')
  if url.startswith(('data:','https:','http:')):return match.group(0)
  path=source/url.lstrip('/') if url.startswith('/') else css_file.parent/url
  if not path.is_file():return match.group(0)
  mime=mimetypes.guess_type(str(path))[0] or 'application/octet-stream'
  return 'url("data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode()+'")'
 return re.sub(r'url\(([^)]+)\)',replace,css)
for original in source.rglob('*.html'):
 target=output/original.relative_to(source)
 text=original.read_text()
 def style(match):
  path=source/match.group(1).lstrip('/')
  return '<style>'+embed_css(path.read_text(),path)+'</style>'
 text=re.sub(r'<link rel="stylesheet" href="([^"]+)"\s*/?>',style,text)
 def script(match):
  path=source/match.group(1).lstrip('/')
  return '<script type="module">'+path.read_text()+'</script>'
 text=re.sub(r'<script type="module" src="([^"]+)"></script>',script,text)
 def local_url(value):
  if not value.startswith('/') or value.startswith('//'):return value
  parsed=urlsplit(value);path=output/unquote(parsed.path).lstrip('/')
  if path.is_dir():path=path/'index.html'
  relative=os.path.relpath(path,target.parent).replace(os.sep,'/')
  return urlunsplit(('','',relative,parsed.query,parsed.fragment))
 text=re.sub(r'\b(href|src|action)="(/[^\"]*)"',lambda m:m.group(1)+'="'+local_url(m.group(2))+'"',text)
 text=re.sub(r'\bsrcset="(/[^\"]*)"',lambda m:'srcset="'+', '.join(local_url(part.strip().split(' ')[0])+(' '+part.strip().split(' ',1)[1] if ' ' in part.strip() else '') for part in m.group(1).split(','))+'"',text)
 target.write_text(text)
(output/'START-HERE.txt').write_text('REVIEW PREVIEW ONLY. Production has not been changed.\nExtract the whole ZIP, then double-click index.html. No installation or terminal commands are needed.\nThe service page is services/monthly-financial-health-reports-business-advisory/index.html.\nSelect different dashboard months and use the package buttons to test the local enquiry page.\nThe enquiry button opens an email draft; it does not send email.\nThe PDF is in reports. All demonstration financial data is fictional.\n')
# Original artwork sources are kept in the repository; omit unused large PNGs from this review export.
rendered=''.join(page.read_text() for page in output.rglob('*.html'))
for name in ['finance-hero.png','founder.png']:
 path=output/name
 if path.exists() and name not in rendered:path.unlink()
archive=shutil.make_archive(str(review_dir/'review-preview'),'zip',output)
print(archive)
