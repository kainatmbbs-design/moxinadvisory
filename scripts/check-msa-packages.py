from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlsplit,parse_qs
import os,shutil,json,re
ROOT=Path(__file__).resolve().parents[1]
origin=os.environ.get('SITE_TEST_URL','http://localhost:3000').rstrip('/')
shots=ROOT/'docs/msa-services-packages';shots.mkdir(parents=True,exist_ok=True)
report='/services/monthly-financial-health-reports-business-advisory/'
paths=['/','/pricing/','/services/',report,'/services/bookkeeping/','/services/self-assessment/','/services/virtual-finance-director/','/services/business-plans-financial-forecasts/','/who-we-help/','/contact/','/my-money-privacy/','/services/payroll/','/services/vat/','/services/annual-accounts-corporation-tax/']
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']);page=b.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 for width in [375,768,1440]:
  page.set_viewport_size({'width':width,'height':1000})
  for path in paths:
   response=page.goto(origin+path);assert response.status==200,path
   assert page.locator('main h1').count()==1,path
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,path)
   text=page.locator('main').inner_text()
   for old in ['£30','£90','£100–£250','£550','Everything in Essential','Business and Premium']:
    assert not re.search(re.escape(old)+r'(?![\d,])',text),(path,old)
  for path,name in [('/pricing/','pricing'),('/','home'),('/services/virtual-finance-director/','virtual-finance-director'),('/services/business-plans-financial-forecasts/','business-plans')]:
   if width in [375,1440]:
    page.goto(origin+path);page.screenshot(path=str(shots/f'{name}-{width}.png'),full_page=True)
 page.goto(origin+'/pricing/')
 cards=page.locator('[data-package]');assert cards.count()==3
 for name,price,limit in [('MSA Essential',94.05,50),('MSA Business',189.05,100),('MSA Premium',331.55,100)]:
  card=page.locator(f'[data-package="{name}"]');assert f'£{price}' in card.inner_text();assert f'Up to {limit}' in card.inner_text()
  card.get_by_role('link',name=f'Enquire about {name}').click()
  assert page.locator('#package').input_value()==name
  assert page.locator('#business').get_attribute('required') is not None
  expected={'MSA Essential':'Virtual bookkeeping','MSA Business':'Monthly financial reporting','MSA Premium':'Virtual finance director'}[name]
  assert page.locator('#service').input_value()==expected
  page.locator('#transactions').fill(str(limit+1));assert 'exceeds' in page.locator('#transaction-note').inner_text()
  page.goto(origin+'/pricing/')
 # Catalog data agrees with visible package prices.
 catalog=next(json.loads(s) for s in page.locator('script[type="application/ld+json"]').all_text_contents() if json.loads(s).get('@type')=='OfferCatalog')
 assert [(o['name'],o['price']) for o in catalog['itemListElement']]==[('MSA Essential',94.05),('MSA Business',189.05),('MSA Premium',331.55)]
 # Old links remain usable and explicitly display the current package name and price.
 page.goto(origin+'/contact/?service=Monthly%20Financial%20Health%20Reports%20%26%20Business%20Advisory&package=Premium')
 assert page.locator('#package').input_value()=='MSA Premium'
 assert page.locator('#service').input_value()=='Virtual finance director'
 page.goto(origin+'/contact/?service=Bookkeeping');assert page.locator('#service').input_value()=='Virtual bookkeeping'
 assert page.locator('#package').input_value()=='Standalone service'
 page.locator('#package').select_option('MSA Essential');page.locator('#transactions').fill('65')
 page.locator('#name').fill('Example Owner');page.locator('#email').fill('owner@example.com');page.locator('#business').fill('Example & Co');page.locator('#type').select_option('Sole trader');page.locator('#message').fill('Please quote for this volume.')
 page.evaluate("document.addEventListener('click',e=>{const a=e.target.closest('a');if(a?.href.startsWith('mailto:')){window.draft=a.href;e.preventDefault();}},true)")
 page.get_by_role('button',name='Open email draft').click()
 draft=page.evaluate('window.draft');assert draft.startswith('mailto:contact@moxinadvisory.com')
 body=parse_qs(urlsplit(draft).query)['body'][0]
 for value in ['MSA Essential','Estimated monthly transactions: 65','Example & Co','Please quote']:assert value in body
 assert page.locator('#transactions').input_value()=='65'
 page.locator('#service').select_option('Self Assessment services');assert page.locator('#package').is_disabled();assert page.locator('#transactions').is_disabled()
 # Check the two new routes are in the sitemap, and every internal destination resolves.
 sitemap=page.request.get(origin+'/sitemap.xml').text()
 for path in ['/services/virtual-finance-director/','/services/business-plans-financial-forecasts/']:assert path in sitemap
 checked={}
 for path in paths:
  page.goto(origin+path)
  for href in page.locator('a[href]').evaluate_all('(links)=>links.map(a=>a.getAttribute("href"))'):
   if href.startswith('/'):
    u=urlsplit(href)
    if u.path not in checked:
     response=page.request.get(origin+u.path);assert response.status==200,(path,href);checked[u.path]=response.text() if not u.path.endswith('.pdf') else '';response.dispose()
    if u.fragment:assert f'id="{u.fragment}"' in checked[u.path],href
 assert not errors,errors
 print(json.dumps({'widths':[375,768,1440],'pages':len(paths),'packages':3,'price_schema':'passed','transaction_warnings':'passed','legacy_links':'passed','enquiry_email':'passed','internal_links':'passed','overflow':'none','page_errors':errors}))
 b.close()
