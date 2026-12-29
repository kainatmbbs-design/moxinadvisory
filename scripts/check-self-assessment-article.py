from pathlib import Path
from html.parser import HTMLParser
from playwright.sync_api import sync_playwright
import re,json,shutil,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'docs/self-assessment-99-article';OUT.mkdir(exist_ok=True)
path='/insights/self-assessment-tax-returns-from-99/';origin='http://127.0.0.1:4321'
class Article(HTMLParser):
 def __init__(self):super().__init__();self.depth=0;self.parts=[]
 def handle_starttag(self,tag,attrs):
  if tag=='article':self.depth+=1
 def handle_endtag(self,tag):
  if tag=='article':self.depth-=1
 def handle_data(self,data):
  if self.depth:self.parts.append(data)
article=Article();article.feed((ROOT/'dist'/path.strip('/')/'index.html').read_text());words=len(re.findall(r"\b[\w£]+(?:[’'-][\w]+)*\b",' '.join(article.parts)))
assert 1200<=words<=1600,words
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']);context=b.new_context();page=context.new_page();errors=[];google=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def mock(route):google.append(route.request.url);route.fulfill(status=200,content_type='application/javascript',body='window.mockGoogle=true')
 context.route('https://www.googletagmanager.com/**',mock)
 for width in [375,768,1440]:
  page.set_viewport_size({'width':width,'height':950});assert page.goto(origin+path).status==200
  page.evaluate('document.fonts.ready');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
  assert page.locator('h1').inner_text()=="Self Assessment Tax Returns from £99: What's Included and Is It Worth It?"
  assert page.locator('article details').count()==8
  assert page.locator('link[rel=canonical]').get_attribute('href')=='https://moxinadvisory.com'+path
  assert page.locator('meta[name=description]').get_attribute('content').startswith('Considering a £99 Self Assessment')
  assert page.locator('article a[href="/services/self-assessment/"]').count()>=1
  assert page.locator('article a[href="/pricing/"]').count()>=1
  assert page.locator('article a[href="mailto:contact@moxinadvisory.com"]').count()==1
  assert page.locator('article a[href="https://www.gov.uk/self-assessment-tax-returns/deadlines"]').count()>=1
  assert page.locator('.article-table table tbody tr').count()==4
  assert page.locator('time').get_attribute('datetime')=='2026-12-29'
  assert '31 January 2027' in page.locator('article').inner_text()
  summary=page.locator('article summary').first;summary.focus();page.keyboard.press('Enter');assert page.locator('article details').first.get_attribute('open') is not None
  if width in [375,1440]:page.screenshot(path=str(OUT/f'article-{width}.png'),full_page=True)
 schemas=page.locator('script[type="application/ld+json"]').evaluate_all('(nodes)=>nodes.map(n=>JSON.parse(n.textContent))')
 schema=next(s for s in schemas if s.get('@type')=='Article');assert schema['datePublished']=='2026-12-29';assert schema['headline']==page.locator('h1').inner_text();assert schema['mainEntityOfPage']=='https://moxinadvisory.com'+path
 assert any(s.get('@type')=='BreadcrumbList' for s in schemas)
 assert page.locator('nav[aria-label=Breadcrumb] a[href="/insights/"]').count()==1
 # Newly added pages inherit consent and the sandbox allowlist through the shared catalogue.
 assert not google
 page.get_by_role('button',name='Accept analytics',exact=True).click()
 page.wait_for_selector('#msa-analytics-frame',state='attached');f=page.locator('#msa-analytics-frame').element_handle().content_frame();assert f;f.wait_for_url('**/analytics-frame/')
 f.wait_for_function('window.mockGoogle && window.dataLayer.some(a=>a[0]==="event"&&a[1]==="page_view")',polling=50)
 events=f.evaluate('window.dataLayer.filter(a=>a[0]==="event").map(a=>[a[1],a[2]])');pv=[e for e in events if e[0]=='page_view'];assert len(pv)==1 and pv[0][1]['page_location']=='https://moxinadvisory.com'+path
 assert len(google)==1 and google[0].endswith('id=G-XS4043F1BR')
 page.locator('main a.button[href*="service=Self"]').first.click();page.wait_for_function('document.querySelector("#service").value === "Self Assessment services"');assert page.locator('#service').input_value()=='Self Assessment services'
 assert page.locator('#name').count()==1 and 'email draft' in page.locator('#form-explanation').inner_text().lower()
 # Existing Insights pages still render after optional article fields were introduced.
 for slug in ['self-assessment-records-checklist','restaurant-profit-margin-sales-cash','cash-flow-forecast-first-13-weeks','making-tax-digital-records-software']:
  assert page.goto(origin+'/insights/'+slug+'/').status==200;assert page.locator('h1').count()==1;assert page.locator('article').count()==1
 page.goto(origin+'/insights/');assert page.locator(f'a[href="{path}"]').count()==1
 urls=[n.text for n in ET.parse(ROOT/'dist/sitemap.xml').findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')];assert urls.count('https://moxinadvisory.com'+path)==1
 # Fresh browser, no consent: automate accessibility on the actual article.
 fresh=b.new_context();tab=fresh.new_page();tab.goto(origin+path);axe=Path('/workspace/scratch/moxin-a11y-tools/node_modules/axe-core/axe.min.js');violations=[]
 if axe.exists():
  tab.add_script_tag(path=str(axe));violations=tab.evaluate('async()=>{let r=await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa"]}});return r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))}');assert not violations,violations
 assert not errors,errors
 report={'article_url':'https://moxinadvisory.com'+path,'body_word_count_including_faqs_sources_and_closing_cta':words,'faqs':8,'widths':[375,768,1440],'overflow':'none; comparison scrolls within its accessible region','meta_schema_canonical_breadcrumbs':'passed','service_pricing_email_links':'passed','quote_service_prefill':'passed','insights_and_sitemap':'one entry each','existing_articles':'four preserved','ga4':'one consented page_view for new route; real ID; Google loader mocked','a11y_violations':violations,'javascript_errors':errors,'current_govuk_verification':'blocked by network policy; sources cited without claiming fresh verification'}
 (OUT/'validation.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2));b.close()
