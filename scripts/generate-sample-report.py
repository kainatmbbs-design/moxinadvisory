"""Regenerate the committed fictional sample PDF. Requires reportlab (development only)."""
from pathlib import Path
import json
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.pagesizes import A4
from reportlab.graphics.shapes import Drawing, Line, PolyLine, String, Circle

ROOT=Path(__file__).resolve().parents[1]
data=json.loads((ROOT/'src/data/financial-demo.json').read_text())
months=data['months'];month=months[-1];prior=months[-2]
navy=colors.HexColor('#08233f');gold=colors.HexColor('#d7b26b');muted=colors.HexColor('#536475');pale=colors.HexColor('#f5f6f8')
# Embed Open Sans when available so the PDF does not depend on viewer font substitution.
font_dir=Path('/usr/share/fonts/truetype/open-sans')
if (font_dir/'OpenSans-Regular.ttf').exists():
 pdfmetrics.registerFont(TTFont('ReportSans',str(font_dir/'OpenSans-Regular.ttf')))
 pdfmetrics.registerFont(TTFont('ReportSans-Bold',str(font_dir/'OpenSans-Bold.ttf')))
 pdfmetrics.registerFontFamily('ReportSans',normal='ReportSans',bold='ReportSans-Bold',italic='ReportSans',boldItalic='ReportSans-Bold')
 regular='ReportSans';bold='ReportSans-Bold'
else:
 regular='Helvetica';bold='Helvetica-Bold'
styles=getSampleStyleSheet()
styles.add(ParagraphStyle(name='ReportTitle',fontName=bold,fontSize=30,leading=35,textColor=navy,spaceAfter=18))
styles.add(ParagraphStyle(name='ReportHeading',fontName=bold,fontSize=17,leading=23,textColor=navy,spaceBefore=12,spaceAfter=12))
styles.add(ParagraphStyle(name='ReportBody',fontName=regular,fontSize=10,leading=16,textColor=navy,spaceAfter=10))
styles.add(ParagraphStyle(name='ReportSmall',fontName=regular,fontSize=8,leading=12,textColor=muted,spaceAfter=8))
styles.add(ParagraphStyle(name='ReportKicker',fontName=bold,fontSize=9,leading=14,textColor=colors.HexColor('#795622'),spaceAfter=14))
P=lambda text,style='ReportBody':Paragraph(text,styles[style])
fmt=lambda v:f'£{v:,.0f}'
def stats(m):
 e=sum(m['expenses'].values());g=m['revenue']-m['costOfSales'];p=g-e
 return e,g,p,p/m['revenue']*100
expense,gross,profit,margin=stats(month)
path=ROOT/'public/reports/moxin-sterling-sample-financial-health-report.pdf'
path.parent.mkdir(parents=True,exist_ok=True)
doc=SimpleDocTemplate(str(path),pagesize=A4,rightMargin=44,leftMargin=44,topMargin=95,bottomMargin=57,title='Fictional sample financial health report | Moxin Sterling Advisory',author='Moxin Sterling Advisory',subject='Demonstration financial report. All company details and figures are fictional.',pageCompression=1)
def frame(canvas,doc):
 w,h=A4;canvas.saveState();canvas.setFillColor(navy);canvas.rect(0,h-72,w,72,fill=1,stroke=0)
 canvas.setFillColor(gold);canvas.setFont(bold,13);canvas.drawString(44,h-32,'MOXIN STERLING ADVISORY')
 canvas.setFont(regular,8);canvas.setFillColor(colors.white);canvas.drawString(44,h-49,'MONTHLY FINANCIAL HEALTH REPORT  /  FICTIONAL SAMPLE')
 canvas.setStrokeColor(gold);canvas.line(44,43,w-44,43);canvas.setFillColor(muted);canvas.setFont(regular,7)
 canvas.drawString(44,30,'Fictional data only. Not a client report or financial advice.')
 canvas.drawRightString(w-44,30,f'{doc.page}  /  contact@moxinadvisory.com');canvas.restoreState()
def table(rows,widths=None,header=True):
 t=Table(rows,colWidths=widths,hAlign='LEFT',repeatRows=1 if header else 0)
 commands=[('VALIGN',(0,0),(-1,-1),'TOP'),('FONTNAME',(0,0),(-1,-1),regular),('FONTSIZE',(0,0),(-1,-1),9),('LEADING',(0,0),(-1,-1),13),('TOPPADDING',(0,0),(-1,-1),6),('BOTTOMPADDING',(0,0),(-1,-1),6),('LEFTPADDING',(0,0),(-1,-1),10),('RIGHTPADDING',(0,0),(-1,-1),10),('TEXTCOLOR',(0,0),(-1,-1),navy),('LINEBELOW',(0,0),(-1,-1),.4,colors.HexColor('#dce2e8'))]
 if header:commands += [('BACKGROUND',(0,0),(-1,0),navy),('TEXTCOLOR',(0,0),(-1,0),colors.white),('FONTNAME',(0,0),(-1,0),bold)]
 t.setStyle(TableStyle(commands));return t
story=[P('A clearer monthly view.','ReportKicker'),P('Financial health<br/>report','ReportTitle'),P(f"{data['company']}  |  {month['label']}",'ReportHeading'),P('DEMONSTRATION ONLY · ALL FIGURES AND COMPANY DETAILS ARE FICTIONAL','ReportKicker'),P('A concise management view of trading, cash and priorities. Amounts are in GBP. Operating profit is before interest and tax. This sample is illustrative and does not describe a real business.'),Spacer(1,10)]
kpis=[['Monthly revenue',fmt(month['revenue']),'Gross profit',fmt(gross)],['Operating profit',fmt(profit),'Operating margin',f'{margin:.1f}%'],['Cash balance',fmt(month['cash']),'Unpaid customer invoices',fmt(month['invoices'])]]
story += [table(kpis,[115,112,165,115],False),Spacer(1,17),P('The month at a glance','ReportHeading'),P(f"Revenue rose {((month['revenue']/prior['revenue'])-1)*100:.1f}% from May. Gross profit of {fmt(gross)} represents a {gross/month['revenue']*100:.1f}% gross margin. Operating costs were {fmt(expense)}, leaving {fmt(profit)} of operating profit."),P(f"Revenue was {fmt(month['budgetRevenue']-month['revenue'])} below the illustrative budget. Operating profit was {fmt(month['budgetProfit']-profit)} below budget. The movement needs investigation before a forecast is revised."),P('Profit does not equal available cash','ReportHeading'),P(f"The cash balance is {fmt(month['cash'])}, while {fmt(month['invoices'])} remains in customer invoices and {fmt(month['creditors'])} is owed to suppliers. Review payment timings before committing cash. Of customer invoices, {fmt(month['overdue'])} is overdue."),P('This report is based on invented, complete and reconciled records. No accounting system connection, audit, tax calculation or forecast assurance is implied.','ReportSmall'),PageBreak()]
story += [P('Trading performance','ReportTitle'),P('January to June 2026 · Fictional demonstration series','ReportSmall')]
chart=Drawing(507,165)
x=lambda i:48+i*86;y=lambda v:27+v/20000*110
for v in range(0,20001,5000):
 chart.add(Line(48,y(v),478,y(v),strokeColor=colors.HexColor('#e4e0d8'),strokeWidth=.5));chart.add(String(4,y(v)-3,f'£{v//1000}k',fontName=regular,fontSize=8,fillColor=muted))
for i,m in enumerate(months):chart.add(String(x(i)-9,12,m['short'],fontName=regular,fontSize=8,fillColor=muted))
for color,key in [(navy,'revenue'),(colors.HexColor('#85612b'),'profit')]:
 points=[]
 for i,m in enumerate(months):points.extend([x(i),y(m['revenue'] if key=='revenue' else stats(m)[2])])
 chart.add(PolyLine(points,strokeColor=color,strokeWidth=2))
 for i,m in enumerate(months):chart.add(Circle(x(i),y(m['revenue'] if key=='revenue' else stats(m)[2]),2.5,fillColor=color,strokeColor=color))
chart.add(String(55,152,'Navy: revenue     Brass: operating profit',fontName=regular,fontSize=8,fillColor=navy))
story += [chart,table([['Month','Revenue','Gross profit','Operating costs','Operating profit']]+[[m['short'],fmt(m['revenue']),fmt(stats(m)[1]),fmt(stats(m)[0]),fmt(stats(m)[2])] for m in months],[65,105,105,115,117]),Spacer(1,12),P('June operating expenses','ReportHeading'),table([['Category','Amount','Share of operating expenses']]+[[label,fmt(value),f'{value/expense*100:.1f}%'] for label,value in month['expenses'].items()],[195,115,197]),P(f'Total operating expenses: {fmt(expense)}. Cost of sales of {fmt(month["costOfSales"])} is excluded from the expense breakdown. Percentages are rounded.','ReportSmall'),PageBreak()]
story += [P('Priorities & next steps','ReportTitle'),P('A management conversation, supported by the figures.','ReportBody'),P('Budget versus actual','ReportHeading'),table([['Measure','Actual','Budget','Difference'],['Revenue',fmt(month['revenue']),fmt(month['budgetRevenue']),'-'+fmt(month['budgetRevenue']-month['revenue'])],['Operating profit',fmt(profit),fmt(month['budgetProfit']),'-'+fmt(month['budgetProfit']-profit)]],[170,110,110,117]),P('Difference is actual less budget. Budgets are invented for this sample. No budget is supplied for cash, gross profit or operating expenses.','ReportSmall'),P('Recommended action plan','ReportHeading')]
for title,body in [
 ('1. Follow up overdue invoices',f'Business owner · Week 1. Agree a collection plan for {fmt(month["overdue"])} of overdue balances. Confirm disputed invoices, assign an owner and record a follow-up date.'),
 ('2. Map upcoming cash commitments',f'Business owner · Week 1. Check the {fmt(month["creditors"])} supplier balance against payment dates. Update a short-term cash view using expected receipts and known commitments.'),
 ('3. Understand the sales gap',f'Business owner with adviser · Monthly review. Investigate the {fmt(month["budgetRevenue"]-month["revenue"])} revenue gap. Review sales mix and direct costs before considering pricing or spending changes.'),
]:story += [P(title,'ReportBody'),P(body,'ReportSmall')]
story += [P('How the figures are calculated','ReportHeading'),P(f'Gross profit = {fmt(month["revenue"])} revenue less {fmt(month["costOfSales"])} cost of sales = {fmt(gross)}. Operating profit = {fmt(gross)} less {fmt(expense)} operating expenses = {fmt(profit)}. Operating margin = operating profit ÷ revenue = {margin:.1f}%. Customer invoices include overdue balances. Cash, debtor and creditor figures are period-end balances.','ReportSmall'),P('Discuss your business','ReportHeading'),P('For a personalised reporting quote, contact <b>contact@moxinadvisory.com</b> or visit <b>moxinadvisory.com</b>. The scope of any engagement is agreed separately. No outcome or future performance is guaranteed.','ReportSmall')]
doc.build(story,onFirstPage=frame,onLaterPages=frame)
print(path)
