from pathlib import Path
from playwright.sync_api import sync_playwright
import json,shutil,os,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/seo';OUT.mkdir(exist_ok=True)
origin=os.environ.get('SITE_TEST_URL','http://127.0.0.1:4321').rstrip('/')
urls=ET.parse(ROOT/'dist/sitemap.xml').findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')
paths=[u.text.replace('https://moxinadvisory.com','') for u in urls]+['/my-money-privacy/','/404.html']
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 context=browser.new_context();page=context.new_page();errors=[];third_party=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('request',lambda request:third_party.append(request.url) if request.url.startswith('http') and not request.url.startswith(origin) else None)
 page.add_init_script("""window.lab={lcp:0,cls:0}; new PerformanceObserver(l=>{for(const e of l.getEntries())window.lab.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.lab.cls+=e.value}).observe({type:'layout-shift',buffered:true});""")
 lab=[]
 for width in [375,768,1440]:
  page.set_viewport_size({'width':width,'height':950})
  for path in paths:
   response=page.goto(origin+path);assert response.status==200,(path,response.status)
   page.evaluate('document.fonts.ready');assert page.locator('h1').count()==1,path
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,path,'overflow')
   assert page.locator('img').evaluate_all('(imgs)=>imgs.every(i=>i.loading==="lazy"||(i.complete&&i.naturalWidth>0))'),(path,'failed image')
   if path in ['/','/services/self-assessment/','/services/restaurant-takeaway-accounting/']:
    page.wait_for_timeout(150);lab.append({'path':path,'width':width,**page.evaluate('window.lab')})
    if width in [375,1440]:page.screenshot(path=str(OUT/(('home' if path=='/' else path.strip('/').replace('/','-'))+f'-{width}.png')),full_page=True)
  page.goto(origin+'/services/self-assessment/?x=ignored')
  summary=page.locator('details summary').first;summary.focus();page.keyboard.press('Enter');assert page.locator('details').first.get_attribute('open') is not None
 page.set_viewport_size({'width':375,'height':950});page.goto(origin+'/')
 page.get_by_role('button',name='Menu').click();assert page.get_by_role('navigation',name='Main navigation').is_visible();page.keyboard.press('Escape');assert page.get_by_role('button',name='Menu').get_attribute('aria-expanded')=='false'
 for path in paths:
  if path.startswith('/services/') and path!='/services/':
   page.goto(origin+path);link=page.locator('main a[href^="/contact/?service="]').first;href=link.get_attribute('href');page.goto(origin+href)
   assert page.locator('#service').input_value(),(path,'service not selected')
 page.goto(origin+'/contact/?service=Self%20Assessment%20services&intent=consultation')
 assert 'introductory consultation' in page.locator('#message').input_value()
 page.locator('#name').fill('Test owner');page.locator('#email').fill('owner@example.test');page.locator('#type').select_option('Sole trader')
 page.get_by_role('button',name='Open email draft').click();assert 'Email draft requested' in page.locator('#form-status').inner_text();assert page.locator('#message').input_value()
 page.goto(origin+'/services/monthly-financial-health-reports-business-advisory/')
 before=page.locator('[data-metric="0"]').inner_text();page.locator('#report-month').select_option('0');assert before!=page.locator('[data-metric="0"]').inner_text()
 pdf=page.request.get(origin+'/reports/moxin-sterling-sample-financial-health-report.pdf');assert pdf.status==200 and pdf.body().startswith(b'%PDF')
 # Audit representative templates; this does not claim a complete manual accessibility review.
 axe=Path('/workspace/scratch/moxin-a11y-tools/node_modules/axe-core/axe.min.js')
 a11y=[]
 if axe.exists():
  for path in ['/','/services/self-assessment/','/services/restaurant-takeaway-accounting/','/areas-we-serve/','/my-money/','/insights/making-tax-digital-records-software/','/contact/']:
   page.goto(origin+path);page.add_script_tag(path=str(axe));result=page.evaluate('async()=>{let r=await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa"]}});return r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))}')
   a11y.append({'path':path,'violations':result})
 nojs=browser.new_context(java_script_enabled=False,viewport={'width':375,'height':950});tab=nojs.new_page();tab.goto(origin+'/contact/');assert tab.get_by_role('navigation',name='Main navigation').is_visible();assert 'email' in tab.locator('noscript').inner_text()
 assert not errors,errors;assert not third_party,third_party
 report={'pages':len(paths),'widths':[375,768,1440],'overflow':'none','image_loading':'passed','mobile_navigation':'passed','faqs':'keyboard passed','service_prefill':'passed','email_draft':'passed; no delivery claimed','dashboard':'month selection passed','sample_pdf':'passed','no_js':'passed','third_party_requests':third_party,'javascript_errors':errors,'accessibility':a11y,'local_lab_observations':lab,'lab_limits':'Unthrottled local Chromium. LCP/CLS observations are not field Core Web Vitals; INP not measured.'}
 (OUT/'browser-validation.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2));assert not any(r['violations'] for r in a11y),a11y
 browser.close()
