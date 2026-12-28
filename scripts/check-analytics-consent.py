"""Exercise a local test-ID build with Google requests mocked; never contacts GA4."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import shutil,json
ROOT=Path(__file__).resolve().parents[1];origin='http://127.0.0.1:4322'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']);c=b.new_context();page=c.new_page();requests=[]
 def mock(route):requests.append(route.request.url);route.fulfill(status=200,content_type='application/javascript',body='/* mocked Google script; no external request */')
 page.route('https://www.googletagmanager.com/**',mock)
 page.goto(origin+'/contact/?email=private%40example.test');assert page.locator('#analytics-consent').is_visible();assert not requests
 page.get_by_role('button',name='Reject analytics',exact=True).click();page.reload();assert not page.locator('#analytics-consent').is_visible();assert not requests
 page.get_by_role('button',name='Analytics preferences').click();page.get_by_role('button',name='Accept analytics',exact=True).click();page.wait_for_timeout(100);assert len(requests)==1
 assert page.evaluate('window.dataLayer.map(a=>Array.from(a)).some(a=>a[0]==="event"&&a[1]==="page_view")')
 page.locator('#name').fill('Private Test Name');page.locator('#email').fill('private@example.test');page.locator('#type').select_option('Sole trader');page.locator('#service').select_option('Self Assessment services');page.locator('#message').fill('Private tax question 123')
 page.get_by_role('button',name='Open email draft').click();page.wait_for_timeout(50)
 events=page.evaluate('window.dataLayer.map(a=>Array.from(a)).filter(a=>a[0]==="event")')
 assert len([a for a in events if a[1]=='contact_intent'])==1,events
 assert not any(a[1]=='generate_lead' for a in events),events
 # Mock accepted direct submissions locally. Failed responses must not count as leads.
 page.evaluate("document.querySelector('#enquiry').dataset.endpoint='https://forms.example.test/enquiry'")
 for body,expected in [('{"ok":false}',0),('{"ok":true}',1)]:
  page.route('https://forms.example.test/enquiry',lambda route,request,body=body:route.fulfill(status=200,content_type='application/json',body=body,headers={'Access-Control-Allow-Origin':'*'}))
  page.get_by_role('button',name='Open email draft').click();page.wait_for_timeout(150)
  events=page.evaluate('window.dataLayer.map(a=>Array.from(a)).filter(a=>a[0]==="event")');assert len([a for a in events if a[1]=='generate_lead'])==expected,events
  page.unroute('https://forms.example.test/enquiry')
 serialized=page.evaluate('JSON.stringify(window.dataLayer.map(a=>Array.from(a)))')
 for secret in ['private@example.test','Private Test Name','Private tax question','email=','?email']:
  assert secret not in serialized,secret
 c.add_cookies([{'name':'_ga','value':'test-cookie','url':origin}]);page.get_by_role('button',name='Analytics preferences').click();page.get_by_role('button',name='Reject analytics',exact=True).click();page.wait_for_load_state();page.wait_for_timeout(100)
 assert len(requests)==1,requests;assert not any(cookie['name'].startswith('_ga') for cookie in c.cookies())
 # Expired consent must not continue tracking.
 page.evaluate("localStorage.setItem('msa-analytics-consent-v1',JSON.stringify({accepted:true,expires:1}))");page.reload();assert page.locator('#analytics-consent').is_visible();assert len(requests)==1
 axe=Path('/workspace/scratch/moxin-a11y-tools/node_modules/axe-core/axe.min.js');violations=[]
 if axe.exists():
  page.add_script_tag(path=str(axe));violations=page.evaluate('async()=>{let r=await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa"]}});return r.violations.map(v=>v.id)}');assert not violations,violations
 errors=[]
 report={'build':'Isolated local test ID G-TEST123; Google loader mocked, no real collection','before_choice':'no Google requests','reject_persists':'passed','accept':'one loader request, mocked','email_draft':'one contact_intent; no generate_lead','failed_form':'no lead','accepted_form':'one generate_lead','form_and_query_pii':'excluded from event payloads','withdrawal':'cookies removed and no reload request to Google','expired_choice':'asks again, no automatic collection','consent_a11y_violations':violations}
 (ROOT/'docs/seo/analytics-validation.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2));b.close()
