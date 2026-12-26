from playwright.sync_api import sync_playwright
from pathlib import Path
import os,shutil,json
ROOT=Path(__file__).resolve().parents[1]
origin=os.environ.get('SITE_TEST_URL','http://localhost:3000').rstrip('/')
out=ROOT/'docs/package-labels-five-percent';out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']);page=b.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 for width in [375,768,1440]:
  page.set_viewport_size({'width':width,'height':1000})
  for path in ['/','/pricing/','/services/','/services/bookkeeping/','/services/self-assessment/','/services/monthly-financial-health-reports-business-advisory/','/services/virtual-finance-director/','/services/business-plans-financial-forecasts/','/services/payroll/','/services/vat/','/services/annual-accounts-corporation-tax/','/services/management-accounts-cash-flow/']:
   assert page.goto(origin+path).status==200
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,path)
   text=page.locator('main').inner_text();assert 'MSA Growth' not in text
   if path.startswith('/services/') and path!='/services/':assert page.locator('[data-service-packages]').count()==1,path
  for path,name in [('/pricing/','pricing'),('/services/','services'),('/','home'),('/services/bookkeeping/','bookkeeping')]:
   if width in [375,1440]:
    page.goto(origin+path);page.screenshot(path=str(out/f'{name}-{width}.png'),full_page=True)
 page.goto(origin+'/pricing/')
 for name,fee in [('MSA Essential','£94.05'),('MSA Business','£189.05'),('MSA Premium','£331.55')]:
  card=page.locator(f'[data-package="{name}"]');assert fee in card.locator('.monthly-price').inner_text()
  card.get_by_role('link',name=f'Enquire about {name}').click()
  assert page.locator('#package').input_value()==name
  assert fee in page.locator('#package option:checked').inner_text()
  page.goto(origin+'/pricing/')
 schema=next(json.loads(s) for s in page.locator('script[type="application/ld+json"]').all_text_contents() if json.loads(s).get('@type')=='OfferCatalog')
 assert [o['price'] for o in schema['itemListElement']]==[94.05,189.05,331.55]
 page.goto(origin+'/services/self-assessment/');assert page.locator('[data-detailed-package]').count()==0
 assert 'Self Assessment Return' in page.locator('[data-standalone-package]').inner_text()
 assert page.locator('[data-service-packages] .service-package-list').count()==0
 page.goto(origin+'/services/business-plans-financial-forecasts/');assert page.locator('[data-detailed-package]').count()==0
 assert '£199–£399' in page.locator('[data-standalone-package]').inner_text()
 page.goto(origin+'/contact/?package=MSA%20Growth');assert page.locator('#package').input_value()=='MSA Premium'
 assert '£331.55' in page.locator('#package option:checked').inner_text()
 assert not errors,errors
 print(json.dumps({'widths':[375,768,1440],'service_associations':'passed','prices':'94.05 / 189.05 / 331.55','price_schema':'passed','enquiry_prices':'passed','legacy_Growth_link':'passed','separate_work':'passed','overflow':'none','page_errors':errors}));b.close()
