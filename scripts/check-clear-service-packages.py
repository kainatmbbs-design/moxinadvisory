from pathlib import Path
from playwright.sync_api import sync_playwright
import os,shutil,json,re
ROOT=Path(__file__).resolve().parents[1]
origin=os.environ.get('SITE_TEST_URL','http://localhost:3000').rstrip('/')
out=ROOT/'docs/clear-service-packages';out.mkdir(parents=True,exist_ok=True)
report='/services/monthly-financial-health-reports-business-advisory/'
services=['bookkeeping','self-assessment','virtual-finance-director','business-plans-financial-forecasts','vat','payroll','annual-accounts-corporation-tax','management-accounts-cash-flow']
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']);page=b.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 for width in [375,768,1440]:
  page.set_viewport_size({'width':width,'height':1000});assert page.goto(origin+'/').status==200
  home=page.locator('main').inner_text()
  for name in ['MSA Essential','MSA Business','MSA Premium']:assert name not in home,(width,name)
  assert not re.search(r'£\s*\d',home),width
  assert page.locator('.new-service').count()==5
  assert page.locator('.home-service-packages,.msa-pricing-preview').count()==0
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if width in [375,1440]:page.screenshot(path=str(out/f'home-{width}.png'),full_page=True)
  for slug in services:
   assert page.goto(origin+f'/services/{slug}/').status==200
   assert page.locator('#service-packages').count()==1,slug
   assert page.locator('[data-standalone-package]').count()==1,slug
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,slug)
   for heading in page.locator('#service-packages h3').all():assert heading.locator('strong').count()==1
   if width in [375,1440] and slug in ['bookkeeping','self-assessment','virtual-finance-director','business-plans-financial-forecasts']:
    page.locator('#service-packages').screenshot(path=str(out/f'{slug}-{width}.png'))
  assert page.goto(origin+report).status==200
  assert page.locator('[data-detailed-package]').count()==2
  assert page.locator('[data-detailed-package="MSA Essential"]').count()==0
  assert page.locator('#monthly-packages').count()==1
  if width in [375,1440]:page.locator('#service-packages').screenshot(path=str(out/f'reporting-{width}.png'))
 # Each detailed package CTA still selects the correct package and fee.
 page.goto(origin+'/services/bookkeeping/')
 for name,fee in [('MSA Essential','£94.05'),('MSA Business','£189.05'),('MSA Premium','£331.55')]:
  card=page.locator(f'[data-detailed-package="{name}"]')
  assert fee in card.inner_text();assert 'What’s included' in card.inner_text()
  card.get_by_role('link',name=f'Enquire about {name}').click()
  assert page.locator('#package').input_value()==name
  assert fee in page.locator('#package option:checked').inner_text()
  page.goto(origin+'/services/bookkeeping/')
 page.goto(origin+'/services/self-assessment/')
 assert page.locator('[data-detailed-package]').count()==0
 assert '£99–£299' in page.locator('[data-standalone-package]').inner_text()
 page.get_by_role('link',name='Request a personalised quote',exact=True).click()
 assert page.locator('#service').input_value()=='Self Assessment services'
 page.goto(origin+'/services/business-plans-financial-forecasts/')
 assert page.locator('[data-detailed-package]').count()==0
 assert '£199–£399' in page.locator('[data-standalone-package]').inner_text()
 assert 'Three-year financial forecasts' in page.locator('[data-standalone-package]').inner_text()
 # Existing pricing remains the complete three-package comparison.
 page.goto(origin+'/pricing/');assert page.locator('[data-package]').count()==3
 checked={}
 for path in ['/','/pricing/','/services/',report]+[f'/services/{slug}/' for slug in services]:
  page.goto(origin+path)
  for href in page.locator('a[href]').evaluate_all('(links)=>links.map(a=>a.getAttribute("href"))'):
   if href.startswith('/'):
    from urllib.parse import urlsplit
    u=urlsplit(href)
    if u.path not in checked:
     response=page.request.get(origin+u.path);assert response.status==200,(path,href);checked[u.path]=response.text() if not u.path.endswith('.pdf') else '';response.dispose()
    if u.fragment:assert f'id="{u.fragment}"' in checked[u.path],href
 assert not errors,errors
 print(json.dumps({'widths':[375,768,1440],'homepage':'no package names, prices or details','service_sections':9,'bold_names':'passed','package_inclusions':'passed','enquiries':'passed','standalone_services':'passed','pricing_preserved':'passed','local_links':'passed','overflow':'none','page_errors':errors}));b.close()
