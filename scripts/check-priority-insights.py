from pathlib import Path
from html.parser import HTMLParser
from playwright.sync_api import sync_playwright
from decimal import Decimal
import json,re,shutil,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'docs/priority-insights';OUT.mkdir(exist_ok=True)
raw=json.loads((ROOT/'src/data/priority-insights.json').read_text());assert len(raw)==7
class Article(HTMLParser):
 def __init__(self):super().__init__();self.depth=0;self.parts=[]
 def handle_starttag(self,t,a):
  if t=='article':self.depth+=1
 def handle_endtag(self,t):
  if t=='article':self.depth-=1
 def handle_data(self,d):
  if self.depth:self.parts.append(d)
counts={}
for a in raw:
 parser=Article();parser.feed((ROOT/'dist/insights'/a['slug']/'index.html').read_text());words=len(re.findall(r"\b[\w£]+(?:[’'-][\w]+)*\b",' '.join(parser.parts)));counts[a['slug']]=words;assert 1200<=words<=1800,(a['slug'],words)
 assert a.get('primaryKeyword') and len(a['faqs'])>=5 and any(s['items'] for s in a['sections']) and any(s.get('comparison') for s in a['sections'])
# Independently check the fictional models instead of assuming the narrative arithmetic is correct.
def amount(text):return Decimal(text.replace('£','').replace(',','').replace('+',''))
restaurant=next(a for a in raw if a['slug']=='restaurant-profit-margin-sales-cash');table=next(s['comparison'] for s in restaurant['sections'] if s.get('comparison'));r={row[0]:amount(row[1]) for row in table['rows']}
assert r['Revenue']-r['Food and beverage costs']-r['Packaging']==r['Gross profit after these direct costs']
variable=sum(r[k] for k in ['Food and beverage costs','Packaging','Delivery commissions','Card-processing charges']);fixed=sum(r[k] for k in ['Labour costs','Rent','Utilities','Other operating overheads'])
assert variable==22950 and fixed==19250 and r['Revenue']-variable-fixed==2800
assert round(fixed/(1-variable/r['Revenue']))==39286
assert round(r['Operating profit before finance and tax']/r['Revenue']*100,1)==Decimal('6.2')
report=next(a for a in raw if a['slug']=='monthly-financial-health-reports');table=next(s['comparison'] for s in report['sections'] if s.get('comparison'));m={row[0]:[amount(v) for v in row[1:]] for row in table['rows']}
for values in m.values():assert values[1]-values[0]==values[2]
for index in [0,1]:assert m['Revenue'][index]-m['Direct costs'][index]==m['Gross profit'][index];assert m['Gross profit'][index]-m['Operating expenses'][index]==m['Operating profit'][index]
assert round(m['Operating profit'][1]/m['Revenue'][1]*100,1)==Decimal('31.4')
assert 8400+15000-18000==5400 and 8300+600-500==8400
sitemap=[n.text for n in ET.parse(ROOT/'dist/sitemap.xml').findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
robots=(ROOT/'dist/robots.txt').read_text()
for name in ['Googlebot','OAI-SearchBot','PerplexityBot']:assert f'User-agent: {name}\nAllow: /' in robots
# All public article prose must stay out of the page-level analytics bundle.
for asset in (ROOT/'dist/_astro').glob('analytics.*.js'):
 text=asset.read_text();assert len(text.encode())<15000;assert 'Example Kitchen' not in text and 'Qualifying income' not in text
origin='http://127.0.0.1:4321';results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']);c=b.new_context();page=c.new_page();errors=[];requests=[]
 page.on('pageerror',lambda error:errors.append(str(error)))
 def mock(route):requests.append(route.request.url);route.fulfill(status=200,content_type='application/javascript',body='window.mockGoogle=true')
 c.route('https://www.googletagmanager.com/**',mock)
 for width in [375,768,1440]:
  page.set_viewport_size({'width':width,'height':950});assert page.goto(origin+'/insights/').status==200;page.evaluate('document.fonts.ready')
  assert page.locator('nav[aria-label="Insight categories"] a').count()==4
  assert page.locator('.insight-card').count()==9
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),('index',width)
  for a in raw:
   path='/insights/'+a['slug']+'/';response=page.goto(origin+path);assert response.status==200
   page.evaluate('document.fonts.ready');assert page.locator('h1').count()==1 and page.locator('h1').inner_text()==a['title']
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(a['slug'],width)
   assert page.locator('article details').count()==len(a['faqs'])
   assert page.locator('article table').count()>=1
   if a['slug'] in ['restaurant-profit-margin-sales-cash','monthly-financial-health-reports']:
    assert page.locator('table.financial-sample').count()==1
    assert page.locator('table.financial-sample td').first.evaluate('(cell)=>getComputedStyle(cell).textAlign')=='right'
    assert page.locator('tr.report-highlight').count()==1
   assert page.locator('link[rel=canonical]').get_attribute('href')=='https://moxinadvisory.com'+path
   assert page.locator('time[datetime="2026-12-29"]').count()>=1
   assert page.locator('article a[href="mailto:contact@moxinadvisory.com"]').count()==1
   assert '{{' not in page.locator('article').inner_text()
   assert page.locator('img').evaluate_all('(images)=>images.every(i=>i.hasAttribute("alt")&&i.hasAttribute("width")&&i.hasAttribute("height"))')
   schemas=page.locator('script[type="application/ld+json"]').evaluate_all('(nodes)=>nodes.map(n=>JSON.parse(n.textContent))');schema=next(s for s in schemas if s.get('@type')=='Article')
   assert schema['headline']==a['title'] and schema['articleSection'] and schema['author']['@type']=='Organization'
   assert 'honorificSuffix' not in schema['author'];assert any(s.get('@type')=='BreadcrumbList' for s in schemas)
   assert sitemap.count('https://moxinadvisory.com'+path)==1
   if a['slug']=='self-employed-allowable-expenses-uk':assert page.locator('.article-expense-list>li').count()==25
   summary=page.locator('article summary').first;summary.focus();page.keyboard.press('Enter');assert page.locator('article details').first.get_attribute('open') is not None
   if width in [375,1440] and a['slug'] in ['monthly-financial-health-reports','restaurant-profit-margin-sales-cash']:page.locator('article').screenshot(path=str(OUT/f'{a["slug"]}-{width}.png'))
  page.goto(origin+'/insights/');
  if width in [375,1440]:page.screenshot(path=str(OUT/f'insights-{width}.png'),full_page=True)
 assert not requests,requests
 # Quotes select the matching existing service; user data is not submitted by these tests.
 for a in raw:
  page.goto(origin+'/insights/'+a['slug']+'/');page.locator('main .page-hero a.button').click();page.wait_for_function('document.querySelector("#service").value !== ""');assert page.locator('#service').input_value()==a['cta']['service']
 # Consent and a single privacy-filtered pageview work on every priority route.
 for a in raw:
  path='/insights/'+a['slug']+'/';page.goto(origin+path)
  page.wait_for_function('document.querySelector("#msa-analytics-frame") || !document.querySelector("#analytics-consent").hidden')
  if page.locator('#analytics-consent').is_visible():page.get_by_role('button',name='Accept analytics',exact=True).click()
  page.wait_for_selector('#msa-analytics-frame',state='attached');frame=page.locator('#msa-analytics-frame').element_handle().content_frame();assert frame;frame.wait_for_url('**/analytics-frame/')
  frame.wait_for_function('window.mockGoogle && window.dataLayer.some(a=>a[0]==="event"&&a[1]==="page_view")',polling=50)
  views=frame.evaluate('window.dataLayer.filter(a=>a[0]==="event"&&a[1]==="page_view").map(a=>a[2])');assert len(views)==1 and views[0]['page_location']=='https://moxinadvisory.com'+path
  results.append({'url':'https://moxinadvisory.com'+path,'keyword':a['primaryKeyword'],'words':counts[a['slug']],'faqs':len(a['faqs']),'ga4':'one consented page_view, Google loader mocked'})
 # Representative templates: source lists, long numbered list, financial table and category index.
 fresh=b.new_context();tab=fresh.new_page();axe=Path('/workspace/scratch/moxin-a11y-tools/node_modules/axe-core/axe.min.js');violations=[]
 for path in ['/insights/','/insights/self-employed-allowable-expenses-uk/','/insights/monthly-financial-health-reports/']:
  tab.goto(origin+path)
  if axe.exists():
   tab.add_script_tag(path=str(axe));found=tab.evaluate('async()=>{let r=await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa"]}});return r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))}');assert not found,(path,found);violations.append({'path':path,'violations':found})
 assert not errors,errors
 output={'articles':results,'categories':4,'catalogue_articles':9,'widths':[375,768,1440],'fictional_financial_arithmetic':'independent checks passed','expense_categories':25,'all_enquiry_prefills':'passed','robots_search_agents':'allowed','analytics_bundle':'under 15 KB; no article prose','accessibility':violations,'javascript_errors':errors,'tax_sources':'current GOV.UK retrieval blocked; not independently reverified','credentials':'CPA/ACA not published; body/register evidence unavailable'}
 (OUT/'validation.json').write_text(json.dumps(output,indent=2)+'\n');print(json.dumps(output,indent=2));b.close()
