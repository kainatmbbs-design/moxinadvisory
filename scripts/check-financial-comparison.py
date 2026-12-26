from playwright.sync_api import sync_playwright
from pathlib import Path
import os,shutil,json
ROOT=Path(__file__).resolve().parents[1]
origin=os.environ.get('SITE_TEST_URL','http://localhost:3000').rstrip('/')
route='/services/monthly-financial-health-reports-business-advisory/'
shots=ROOT/'docs/refined-financial-comparison'
shots.mkdir(parents=True,exist_ok=True)
fixture=json.loads((ROOT/'src/data/financial-demo.json').read_text())['months']
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 page=b.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 for width in [375,768,1440]:
  page.set_viewport_size({'width':width,'height':1000});assert page.goto(origin+route).status==200
  page.locator('#report-month').select_option('1')
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),width
  assert page.locator('[data-trading-row]').count()==4
  assert page.locator('[data-balance-row]').count()==3
  assert page.locator('[data-budget-row]').count()==2
  assert 'Not set' not in page.locator('[data-monthly-review]').inner_text()
  assert page.locator('[data-insight]').inner_text()=='Revenue increased by £1,300; operating profit increased by £550.'
  assert page.locator('[data-budget-row="revenue"] [data-budget-variance]').inner_text()=='£200 below plan'
  assert page.locator('[data-budget-row="profit"] [data-budget-variance]').inner_text()=='£50 below plan'
  if width==375:
   for row in page.locator('[data-trading-row]').all():
    assert row.bounding_box()['width']<=page.locator('[data-monthly-review]').bounding_box()['width']
   assert page.locator('.trading-table').evaluate('(e)=>e.scrollWidth<=e.clientWidth')
  page.locator('[data-monthly-review]').screenshot(path=str(shots/f'comparison-{width}.png'))
  page.locator('.financial-dashboard').screenshot(path=str(shots/f'dashboard-{width}.png'))
 # Every month updates each panel, including January's unavailable previous comparison.
 for i,month in enumerate(fixture):
  page.locator('#report-month').select_option(str(i))
  assert page.locator('[data-review-month]').inner_text()==month['label']
  assert page.locator('[data-balance-row="cash"] [data-balance-current]').inner_text()==f'£{month["cash"]:,}'
  assert page.locator('[data-budget-row="revenue"] [data-budget-plan]').inner_text()==f'£{month["budgetRevenue"]:,}'
  for key in ['revenue','gross-profit','expenses','operating-profit']:
   row=page.locator(f'[data-trading-row="{key}"]')
   if i==0:
    assert row.locator('[data-row-change]').inner_text()=='—'
    assert row.locator('[data-row-percentage]').inner_text()=='First month'
   else:
    assert 'First month' not in row.inner_text()
  if i==0:assert 'first month' in page.locator('[data-insight]').inner_text()
 # Keyboard access to the native selector keeps focus while values change.
 page.locator('#report-month').focus();page.keyboard.press('Home');page.keyboard.press('ArrowDown')
 assert page.locator('#report-month').input_value()=='1'
 assert page.locator('#report-month').evaluate('(e)=>document.activeElement===e')
 # Meaningful initial comparison content remains available without JavaScript.
 nojs=b.new_context(java_script_enabled=False,viewport={'width':375,'height':1000});tab=nojs.new_page();tab.goto(origin+route)
 assert tab.locator('[data-trading-row="operating-profit"] [data-row-current]').inner_text()=='£5,800'
 assert tab.locator('[data-budget-row="revenue"] [data-budget-variance]').inner_text()=='£500 below plan'
 assert 'Not set' not in tab.locator('[data-monthly-review]').inner_text()
 assert not errors,errors
 print(json.dumps({'widths':[375,768,1440],'periods':6,'three_panels':'passed','February_values':'passed','no_missing_budgets':'passed','mobile_overflow':'none','keyboard':'passed','no_Javascript':'passed','page_errors':errors}))
 b.close()
