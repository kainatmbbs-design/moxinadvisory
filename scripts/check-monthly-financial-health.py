"""Run against the separate review server. pip install playwright; playwright install chromium."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlsplit,parse_qs
import json,os,shutil
ROOT=Path(__file__).resolve().parents[1]
origin=os.environ.get('SITE_TEST_URL','http://localhost:3000').rstrip('/')
route='/services/monthly-financial-health-reports-business-advisory/'
shots=ROOT/'docs/monthly-financial-health';shots.mkdir(parents=True,exist_ok=True)
data=json.loads((ROOT/'src/data/financial-demo.json').read_text())
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'),args=['--no-sandbox'])
 page=b.new_page();errors=[];page.on('pageerror',lambda error:errors.append(str(error)))
 paths=['/','/pricing/','/services/','/about/','/contact/','/who-we-help/','/privacy/','/my-money-privacy/','/services/bookkeeping/','/services/vat/','/services/payroll/','/services/annual-accounts-corporation-tax/','/services/self-assessment/','/services/management-accounts-cash-flow/','/services/virtual-finance-director/','/services/business-plans-financial-forecasts/',route]
 for width in [375,768,1440]:
  page.set_viewport_size({'width':width,'height':950})
  for path in paths:
   assert page.goto(origin+path).status==200,path
   page.locator('h1').first.wait_for()
   assert page.locator('h1').count()==1,(path,page.locator('h1').all_text_contents())
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(path,width,'horizontal overflow')
  page.goto(origin+route)
  page.screenshot(path=str(shots/f'service-{width}.png'),full_page=True)
  page.locator('#demo-dashboard').screenshot(path=str(shots/f'dashboard-{width}.png'))
  if width==375:
   page.get_by_role('button',name='Menu').click()
   page.get_by_role('navigation').get_by_role('link',name='Services',exact=True).click()
   assert page.url.endswith('/services/')
 page.goto(origin+route)
 for i,m in enumerate(data['months']):
  page.locator('#report-month').select_option(str(i))
  expenses=sum(m['expenses'].values());gross=m['revenue']-m['costOfSales'];profit=gross-expenses
  expected=[f'£{m["revenue"]:,}',f'£{gross:,}',f'£{profit:,}',f'{profit/m["revenue"]*100:.1f}%',f'£{m["cash"]:,}',f'£{m["invoices"]:,}']
  assert page.locator('[data-metric]').all_text_contents()==expected,m['label']
  assert m['label'] in page.locator('.dashboard-status').inner_text()
  assert f'£{expenses:,}' in page.locator('[data-expense-total]').inner_text()
  assert page.locator('[data-trend] circle').count()==(i+1)*2
  if i==0:assert 'first month' in page.locator('[data-insight]').inner_text()
 page.locator('#report-month').select_option('5')
 assert '£200' in page.locator('[data-commentary]').inner_text()
 assert page.locator('[data-expenses] .expense-row').count()==5
 report=page.request.get(origin+'/reports/moxin-sterling-sample-financial-health-report.pdf')
 assert report.status==200 and report.body().startswith(b'%PDF-')
 schemas=page.locator('script[type="application/ld+json"]').all_text_contents()
 service=next(json.loads(s) for s in schemas if json.loads(s).get('@type')=='Service')
 assert service['offers']['price']==199
 assert page.locator('link[rel="canonical"]').get_attribute('href')=='https://moxinadvisory.com'+route
 # All existing local navigation destinations and fragment IDs still resolve.
 checked_links={}
 for path in paths:
  page.goto(origin+path)
  for href in page.locator('a[href]').evaluate_all('(links)=>links.map(a=>a.getAttribute("href"))'):
   if href.startswith('/'):
    parsed=urlsplit(href)
    if parsed.path not in checked_links:
     response=page.request.get(origin+parsed.path)
     assert response.status==200,(path,href)
     checked_links[parsed.path]=response.text() if not parsed.path.endswith('.pdf') else ''
     response.dispose()
    if parsed.fragment:assert f'id="{parsed.fragment}"' in checked_links[parsed.path],href
 # Package CTA and email draft use the existing enquiry adapter.
 page.goto(origin+route)
 page.get_by_role('link',name='Enquire about MSA Premium',exact=True).click()
 assert page.locator('#package').input_value()=='MSA Premium'
 assert page.locator('#business').get_attribute('required') is not None
 assert page.locator('#message-label').inner_text()=='Additional requirements'
 page.locator('#name').fill('Example Owner');page.locator('#email').fill('owner@example.com')
 page.locator('#business').fill('Example & Co');page.locator('#type').select_option('Limited company');page.locator('#message').fill('Please discuss monthly forecasts.')
 page.evaluate("document.addEventListener('click',e=>{const a=e.target.closest('a');if(a?.href.startsWith('mailto:')){window.capturedDraft=a.href;e.preventDefault();}},true)")
 page.get_by_role('button',name='Open email draft').click()
 draft=page.evaluate('window.capturedDraft');assert draft.startswith('mailto:contact@moxinadvisory.com')
 body=parse_qs(urlsplit(draft).query)['body'][0]
 for value in ['MSA Premium','Example & Co','Please discuss monthly forecasts.']:assert value in body
 assert page.locator('#message').input_value()=='Please discuss monthly forecasts.'
 assert 'Email draft requested' in page.locator('#form-status').inner_text()
 # Provider failures remain honest and preserve the entry, with no real message sent.
 page.evaluate("document.querySelector('#enquiry').dataset.endpoint='https://forms.example.test/enquiry'")
 page.route('https://forms.example.test/enquiry',lambda route:route.fulfill(status=503,body='Unavailable',headers={'Access-Control-Allow-Origin':'*'}))
 page.get_by_role('button',name='Open email draft').click()
 page.wait_for_function("document.querySelector('#form-status').textContent.includes('could not be confirmed')")
 assert page.locator('#message').input_value()=='Please discuss monthly forecasts.'
 page.unroute('https://forms.example.test/enquiry')
 page.locator('#service').select_option('VAT returns')
 assert not page.locator('#package-field').is_visible()
 assert page.locator('#package').is_disabled()
 assert page.locator('#business').get_attribute('required') is None
 page.goto(origin+route);page.get_by_role('link',name='Request a Sample Report',exact=True).first.click()
 assert 'Please send me a sample' in page.locator('#message').input_value()
 page.set_viewport_size({'width':375,'height':950})
 page.screenshot(path=str(shots/'enquiry-375.png'),full_page=True)
 page.goto(origin+'/');page.screenshot(path=str(shots/'home-375.png'),full_page=True)
 nojs=b.new_context(java_script_enabled=False,viewport={'width':375,'height':900});tab=nojs.new_page();tab.goto(origin+route)
 assert tab.locator('[data-metric="0"]').inner_text()=='£18,500'
 tab.locator('.dashboard-data summary').click()
 assert tab.get_by_role('table',name='Fictional monthly data').is_visible()
 assert tab.get_by_role('link',name='Download Sample Report').is_visible()
 assert tab.get_by_role('navigation',name='Main navigation').is_visible()
 assert not errors,errors
 print(json.dumps({'pages':len(paths),'widths':[375,768,1440],'dashboard_months':6,'local_links':'passed','packages':'passed','sample_PDF':'passed','email_draft':'passed','mock_failure_preserves_text':'passed','legacy_service_form':'passed','no_JS':'passed','page_errors':errors}))
 b.close()
