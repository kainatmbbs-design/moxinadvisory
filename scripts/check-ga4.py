"""Local integration/privacy tests. Google loader is mocked; no production hits."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,shutil,os,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'docs/ga4';origin=os.environ.get('SITE_TEST_URL','http://127.0.0.1:4321').rstrip('/')
paths=[node.text.replace('https://moxinadvisory.com','') for node in ET.parse(ROOT/'dist/sitemap.xml').findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]+['/my-money-privacy/','/404.html']
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox']);context=b.new_context();page=context.new_page();loads=[];errors=[]
 page.on('pageerror',lambda error:errors.append(str(error)))
 def mock(route):
  loads.append({'url':route.request.url,'referrer':route.request.headers.get('referer','')})
  route.fulfill(status=200,content_type='application/javascript',body='window.mockGoogle=true;try{window.parent.document.querySelector("#message");window.parentBlocked=false}catch{window.parentBlocked=true;}')
 context.route('https://www.googletagmanager.com/**',mock)
 context.route('https://*.google-analytics.com/**',lambda route:route.abort())
 def frame():
  page.wait_for_function('document.querySelector("#msa-analytics-frame")!==null')
  f=page.locator('#msa-analytics-frame').element_handle().content_frame()
  assert f is not None
  f.wait_for_url('**/analytics-frame/')
  f.wait_for_function('window.mockGoogle===true && window.dataLayer.some(a=>a[0]==="event"&&a[1]==="page_view")',polling=50,timeout=10000)
  return f
 def events(f):return f.evaluate('window.dataLayer.filter(a=>a[0]==="event").map(a=>[a[1],a[2]])')
 def count(f,name):return sum(1 for e in events(f) if e[0]==name)
 page.goto(origin+'/contact/?email=private%40example.test&utm_source=newsletter&utm_medium=email&utm_campaign=PrivateClient&gclid=private123',referer='https://private-client.example.test/financial-records?balance=5000')
 assert page.locator('#analytics-consent').is_visible();assert not loads;assert page.evaluate('localStorage.getItem("msa-analytics-visitor-v1")') is None
 page.get_by_role('button',name='Reject analytics',exact=True).click();page.reload();assert not loads;assert not page.locator('#analytics-consent').is_visible()
 page.get_by_role('button',name='Analytics preferences').click();page.get_by_role('button',name='Accept analytics',exact=True).click();f=frame()
 assert len(loads)==1;assert loads[0]['url'].endswith('id=G-XS4043F1BR');assert loads[0]['referrer']==''
 assert f.evaluate('window.parentBlocked===true');assert f.evaluate('document.referrer')==''
 assert f.evaluate('(()=>{try{localStorage.getItem("anything");return false}catch{return true}})()')
 config=f.evaluate('Array.from(window.dataLayer.find(a=>a[0]==="config"))')
 assert config[1]=='G-XS4043F1BR' and config[2]['send_page_view'] is False
 assert config[2]['campaign_source']=='newsletter' and config[2]['campaign_medium']=='email',config
 assert config[2]['page_location']=='https://moxinadvisory.com/contact/' and config[2]['page_referrer']==''
 assert count(f,'page_view')==1
 # Repeated consent acceptance does not initialise a second loader or page_view.
 page.get_by_role('button',name='Analytics preferences').click();page.get_by_role('button',name='Accept analytics',exact=True).click();assert len(loads)==1;assert count(f,'page_view')==1
 page.locator('#name').fill('Private Client Name');page.locator('#email').fill('private@example.test');page.locator('#type').select_option('Sole trader');page.locator('#service').select_option('Self Assessment services');page.locator('#message').fill('Confidential bank balance £123456 and tax reference TEST123')
 page.locator('#enquiry').evaluate('(form)=>{form.requestSubmit();form.requestSubmit()}');f.wait_for_function('window.dataLayer.some(a=>a[0]==="event"&&a[1]==="contact_intent")')
 assert count(f,'contact_intent')==1 and count(f,'generate_lead')==0,events(f)
 page.evaluate("""document.querySelector('#enquiry').dataset.endpoint='https://forms.example.test/enquiry'""")
 for body,lead_count in [('{"ok":false}',0),('{"ok":true}',1)]:
  page.route('https://forms.example.test/enquiry',lambda route,request,body=body:route.fulfill(status=200,content_type='application/json',body=body,headers={'Access-Control-Allow-Origin':'*'}))
  page.get_by_role('button',name='Open email draft').click();page.wait_for_timeout(150);assert count(f,'generate_lead')==lead_count,events(f)
  page.unroute('https://forms.example.test/enquiry')
 # Same successful form cannot be resubmitted unchanged; duplicate callbacks are ignored.
 page.get_by_role('button',name='Open email draft').click()
 page.evaluate("document.dispatchEvent(new CustomEvent('msa-enquiry',{detail:{kind:'form_accepted',submissionId:'form-2'}}))")
 page.wait_for_timeout(100);assert count(f,'generate_lead')==1,events(f)
 for selector,event in [('a[href^="tel:"]','telephone_click'),('a[href^="https://wa.me"]','whatsapp_click'),('[data-analytics="consultation_request"]','consultation_request')]:
  # Prevent external navigation only in this local test; preserve bubbling to the tracking handler.
  page.locator(selector).first.evaluate('(a)=>{a.addEventListener("click",e=>e.preventDefault());a.click();a.click()}')
  page.wait_for_timeout(50);assert count(f,event)==1,(event,events(f))
 assert count(f,'consultation_booked')==0
 serialized=f.evaluate('JSON.stringify(window.dataLayer.map(a=>Array.from(a)))')
 for private in ['Private Client','private@example','123456','TEST123','PrivateClient','private123','private-client','balance=','email=','utm_','gclid=']:
  assert private not in serialized,private
 # Client/session IDs persist across page navigations with consent.
 client_id=config[2]['client_id'];session_id=config[2]['session_id']
 page.goto(origin+'/my-money/');f=frame();next_config=f.evaluate('Array.from(window.dataLayer.find(a=>a[0]==="config"))')
 assert next_config[2]['client_id']==client_id and next_config[2]['session_id']==session_id
 assert next_config[2]['campaign_source']=='newsletter'
 page.locator('[data-analytics="app_store_click"]').evaluate('(a)=>{a.addEventListener("click",e=>e.preventDefault());a.click();a.click()}');page.wait_for_timeout(50);assert count(f,'app_store_click')==1
 # Cookie/banner has no overflow at common widths. Capture mobile consent state.
 page.get_by_role('button',name='Analytics preferences').click()
 for width in [375,768,1440]:
  page.set_viewport_size({'width':width,'height':950});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if width==375:page.screenshot(path=str(OUT/'consent-mobile.png'),full_page=True)
 axe=Path('/workspace/scratch/moxin-a11y-tools/node_modules/axe-core/axe.min.js');violations=[]
 if axe.exists():
  page.add_script_tag(path=str(axe));violations=page.evaluate('async()=>{let r=await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa"]}});return r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))}');assert not violations,violations
 page.get_by_role('button',name='Reject analytics',exact=True).click();assert page.locator('#msa-analytics-frame').count()==0
 assert page.evaluate('localStorage.getItem("msa-analytics-visitor-v1")') is None
 assert page.evaluate('localStorage.getItem("msa-analytics-session-v1")') is None
 before=len(loads);page.reload();assert len(loads)==before
 # Expired preference asks again without loading Google.
 page.evaluate("localStorage.setItem('msa-analytics-consent-v1',JSON.stringify({accepted:true,expires:1}))");page.reload();assert page.locator('#analytics-consent').is_visible();assert len(loads)==before
 # Cross-tab withdrawal stops existing tracking immediately.
 page.get_by_role('button',name='Accept analytics',exact=True).click();frame();other=context.new_page();other.goto(origin+'/');other.wait_for_selector('#msa-analytics-frame',state='attached');other.get_by_role('button',name='Analytics preferences').click();other.get_by_role('button',name='Reject analytics',exact=True).click();page.wait_for_function('!document.querySelector("#msa-analytics-frame")');other.close()
 # Every website page has one banner and one opt-in pageview, with a static known path.
 page.evaluate("localStorage.removeItem('msa-analytics-consent-v1')")
 checked=[]
 for path in paths:
  page.goto(origin+path)
  page.wait_for_function('document.querySelector("#msa-analytics-frame") || !document.querySelector("#analytics-consent").hidden')
  if page.locator('#analytics-consent').is_visible():page.get_by_role('button',name='Accept analytics',exact=True).click()
  f=frame();assert page.locator('#analytics-consent').count()==1;assert count(f,'page_view')==1
  pv=next(e[1] for e in events(f) if e[0]=='page_view');assert pv['page_location']=='https://moxinadvisory.com'+path
  checked.append(path)
 assert not errors,errors
 report={'measurement_id':'G-XS4043F1BR','pages_checked':len(checked),'before_consent':'no Google loader or visitor identifier','reject_persists':'passed','accept':'one loader and one pageview','sandbox':'parent DOM/storage blocked; referrer empty','traffic_sources':'known source/medium labels only; persistence passed','contact_form':'failed response no lead; accepted response one generate_lead; unchanged resubmission prevented','email_drafts':'intent only, not success','telephone_whatsapp_consultation_store':'one event each under repeated click test','booking':'requests only; no booking provider exists','pii_financial_query_filter':'passed','withdrawal_expiry_cross_tab':'passed','mobile_overflow':'none','a11y_violations':violations,'javascript_errors':errors,'google_delivery':'Google script mocked; no test hits sent. Actual account receipt requires GA4 Realtime check.'}
 (OUT/'validation.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2));b.close()
