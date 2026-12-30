# python build_docs.py : builds the Excel files, captions guide and report page from content.py (needs openpyxl)
import datetime as dt
from content import *
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
B,R,A="2340C7","D92F24","CDE4E9";thin=Side(style="thin",color="C9D6D8");O="../"
FIC="Concept project. Tannerbrook Plumbing is a fictional company. Replace every [bracket] before real use."
day=lambda d:dt.date(2027,11,d);cap=lambda d:d[7]+"\n\n"+LIC
FT=lambda **k:Font(name="Arial",**k);FILL=lambda c:PatternFill("solid",fgColor=c)
def head(ws,title,note,heads):
    ws["A1"]=title;ws["A1"].font=FT(size=16,bold=True,color=B);ws["A2"]=note;ws["A2"].font=FT(size=10,italic=True,color=R)
    for j,x in enumerate(heads,1):
        c=ws.cell(4,j,x);c.font=FT(size=10,bold=True,color="FFFFFF");c.fill=FILL(B);c.alignment=Alignment(wrap_text=True,vertical="center")
    ws.row_dimensions[4].height=32;ws.sheet_view.showGridLines=False
def sheet(wb,name,title,note,heads,rows,widths,first=False,h=None):
    ws=wb.active if first else wb.create_sheet();ws.title=name;head(ws,title,note,heads)
    for i,r in enumerate(rows,5):
        for j,x in enumerate(r,1):
            c=ws.cell(i,j,x);c.font=FT(size=10);c.alignment=Alignment(wrap_text=True,vertical="top");c.border=Border(bottom=thin)
            if isinstance(x,dt.date):c.number_format="mmm d, yyyy"
        if h:ws.row_dimensions[i].height=h
    for j,w in enumerate(widths):ws.column_dimensions[chr(65+j)].width=w
    ws.freeze_panes="A5";ws.page_setup.orientation="landscape";ws.page_setup.fitToWidth=1;ws.page_setup.fitToHeight=0;ws.sheet_properties.pageSetUpPr.fitToPage=True
    return ws
ST='"Draft,In review,Changes needed,Approved,Scheduled,Posted,On hold"'
def drop(ws,f,rng):
    v=DataValidation(type="list",formula1=f);ws.add_data_validation(v);v.add(rng)
n=len(D);last=4+n
# 1 calendar
wb=Workbook()
ws=sheet(wb,"November 2027","Tannerbrook Plumbing: November Content Calendar",FIC,["Date","Day","Platform","Pillar","Topic","Headline or hook","Format","Creative direction","Caption","Call to action","Objective","File","Status"],
 [[day(d[0]),day(d[0]).strftime("%a"),d[1],d[2],d[3],d[4],d[5],d[6],cap(d),d[8],d[9],d[10],"Draft"] for d in D],[13,6,11,17,24,28,18,32,62,28,18,24,12],True,190)
drop(ws,ST,f"M5:M{last}");ws.auto_filter.ref=f"A4:M{last}"
sheet(wb,"Content mix","Content pillars and mix","The number of posts updates when the calendar changes.",["Pillar","Purpose","What to watch","Posts"],[[a,b,c,f"=COUNTIF('November 2027'!$D$5:$D${last},A{i})"] for i,(a,b,c) in enumerate(PILL,5)]+[["Total","","",f"=SUM(D5:D{4+len(PILL)})"]],[22,56,34,10])
sheet(wb,"Backup posts","Backup posts","These four graphics are finished. Use one when an approval, video or permission is late.",["Topic","Headline","File","Use when"],[list(b) for b in BACK],[34,42,34,44])
wb.save(O+"TANNERBROOK_CONTENT_CALENDAR_NOVEMBER_2027.xlsx")
# 2 tracker
wb=Workbook();video=lambda d:"Video" in d[10]
ws=sheet(wb,"Approvals","Post approvals",FIC+" Silence is not approval.",["Date","Platform","Post","Plumber must check facts?","Permission needed?","Approver","Approved on","Version","Status","Ready to schedule?"],
 [[day(d[0]),d[1],d[4],"Yes" if d[10]!="05_holiday-sink" else "Yes, wipes and grease","Yes" if video(d) and d[10]!="Video 1" else "No","[Owner or licensed plumber]",None,1,"Draft",f'=IF(AND(I{i}="Approved",G{i}<>""),"Yes","No")'] for i,d in enumerate(D,5)],[13,12,44,18,14,26,14,9,16,16],True)
drop(ws,ST,f"I5:I{last}");ws.conditional_formatting.add(f"J5:J{last}",FormulaRule(formula=['J5="Yes"'],fill=PatternFill("solid",bgColor="CFE8D5")))
ex=[["[Job 1]",dt.date(2027,11,2),"[Plumber]","Yes","Yes","Yes",None],["[Job 2]",dt.date(2027,11,3),"[Plumber]","Yes","No","No","Too stiff. Repair offered in writing"]]
ws=sheet(wb,"Red tag log","Red tag log: find, test, tag","Two sample rows. The plumber fills in one row per visit. Do not write names or addresses here.",["Job number","Date","Plumber","Shutoff found?","Tested?","Tagged?","Note if not tagged","Result"],
 [(ex[i-5] if i<7 else [None]*7)+[f'=IF(A{i}="","",IF(F{i}="Yes","Tagged",IF(F{i}="No",IF(G{i}="","Add a note","Not tagged"),"Not recorded")))'] for i in range(5,125)],[14,14,18,14,12,12,42,16])
drop(ws,'"Yes,No"',"D5:F124")
for i,(a,f,nf) in enumerate([("Visits logged",'=COUNTA(A5:A124)',"0"),("Tagged",'=COUNTIF(H5:H124,"Tagged")',"0"),("Tagged, percent",'=IF(K4=0,"",K5/K4)',"0%"),("Not recorded",'=COUNTIF(H5:H124,"Not recorded")',"0")],4):
    ws.cell(i,10,a).font=FT(size=11,bold=True,color=B);c=ws.cell(i,11,f);c.number_format=nf;c.font=FT(size=11,bold=True)
ws.column_dimensions["J"].width=20
ex=[[dt.datetime(2027,11,8,9,10),"Instagram message","Water heater","Yes",dt.datetime(2027,11,8,9,31)],[dt.datetime(2027,11,13,15,5),"YouTube comment","Slow drain","Yes",dt.datetime(2027,11,15,8,15)]]
ws=sheet(wb,"Inquiries","Inquiry log","Two sample rows, not real customers. Do not write addresses or payment details here.",["Received","Source","Service","In service area?","First reply","Minutes to reply","Within 60 minutes?","Next step","Owner","Result"],
 [(ex[i-5] if i<7 else [None]*5)+[f'=IF(OR(A{i}="",E{i}=""),"",ROUND((E{i}-A{i})*1440,0))',f'=IF(F{i}="","",IF(F{i}<=60,"Yes","No"))',"[Visit booked, not a fit]" if i<7 else None,"[Name]" if i<7 else None,"Sample" if i<7 else None] for i in range(5,65)],[21,20,18,14,21,14,16,28,14,14])
for r in range(5,65):ws.cell(r,1).number_format=ws.cell(r,5).number_format="mmm d, yyyy h:mm AM/PM"
sheet(wb,"Photo permission","Photo, video and review permission","Written permission comes before posting. Store the signed form in the company's own system.",["Date","Job number","What is shown","Homeowner permission","Employee permission","Can be withdrawn until","Where the form is saved","Used in post"],[[None,"[Job number]","[Shutoff valve and red tag]","[Yes / No]","[Yes / No]","[Date or on request]","[Link]","[Date]"]]+[[None]*8 for _ in range(20)],[13,16,34,20,20,24,26,14])
sheet(wb,"Access","Account access","Never store passwords here. Use role-based access and two-step login.",["Account","Who has access","Role","Two-step login on?","Date checked","Remove when"],[[a,"[Name]",r,"[Yes / No]",None,"Work ends or role changes"] for a,r in[("Instagram","Content"),("Meta Business Suite","Scheduling and insights"),("YouTube channel","Editor (limited)"),("Canva","Editor"),("Google Drive folder","Editor"),("Inquiry form","View totals only")]],[26,24,26,18,16,28])
wb.save(O+"TANNERBROOK_WORKFLOW_TRACKER.xlsx")
# 3 report and template
def report(path,sim):
    wb=Workbook();ws=wb.active;ws.title="Summary";tag="SAMPLE DATA. Every number is invented for a fictional company. It does not show real results." if sim else "Template. Enter your own numbers in the light blue cells."
    rows=[]
    for i,d in enumerate(D,5):
        m=M[d[0]] if sim else (None,)*8
        rows.append(([day(d[0]),d[1],d[2],d[4]] if sim else [None]*4)+[*m,f'=IF(E{i}="","",SUM(G{i}:J{i}))',f'=IF(OR(F{i}="",F{i}=0),"",M{i}/F{i})',f'=IF(OR(F{i}="",F{i}=0),"",(I{i}+J{i})/F{i}*1000)'])
    p=sheet(wb,"Posts","Post results",tag+" Reach and saves are for Instagram. Average viewed is for YouTube Shorts.",["Date","Platform","Pillar","Post","Views","Reach","Likes","Comments","Shares","Saves","Average viewed, %","Link clicks","Engagements","Engagement rate by reach","Shares + saves per 1,000 reached"],rows,[13,12,18,42,10,10,9,11,9,9,12,10,13,15,18])
    if not sim:drop(p,'"Instagram,YouTube"',f"B5:B{last}")
    for r in range(5,last+1):
        p.cell(r,14).number_format="0.0%";p.cell(r,15).number_format="0"
        for c in range(1 if not sim else 5,13):
            if c>4:p.cell(r,c).number_format="#,##0"
            else:p.cell(r,c).number_format="mmm d, yyyy" if c==1 else "General"
            if not sim:p.cell(r,c).fill=FILL("E8F3F5")
    def inputs(w,cells):
        if not sim:
            for c in cells:w[c].fill=FILL("E8F3F5")
    t=sheet(wb,"Red tags","Red tag results by week",tag,["Week","Visits completed","Shutoffs tagged","Valve needs repair","Not recorded","Tagged, percent","Check"],[([*x] if sim else [f"Week {i-4}"]+[None]*4)+[f'=IF(OR(B{i}="",B{i}=0),"",C{i}/B{i})',f'=IF(B{i}="","",IF(C{i}+D{i}+E{i}=B{i},"OK","Numbers do not add up"))'] for i,x in enumerate(TAGS,5)]+[["Total"]+[f"=SUM({c}5:{c}8)" for c in "BCDE"]+['=IF(B9=0,"",C9/B9)',""]],[24,12,12,14,12,12,24])
    for r in range(5,10):t.cell(r,6).number_format="0%"
    inputs(t,[c+str(r) for c in "BCDE" for r in range(5,9)])
    q=sheet(wb,"Inquiries","From social inquiry to booked visit",tag,["Source","Inquiries","Qualified","Visits booked","Qualified rate"],[[a]+([*b] if sim else [None]*3)+[f'=IF(OR(B{i}="",B{i}=0),"",C{i}/B{i})'] for i,(a,*b) in enumerate(INQ,5)]+[["Total"]+[f"=SUM({c}5:{c}8)" for c in "BCD"]+['=IF(B9=0,"",C9/B9)']],[42,12,12,14,14])
    for r in range(5,10):q.cell(r,5).number_format="0%"
    inputs(q,[c+str(r) for c in "BCD" for r in range(5,9)])
    a=sheet(wb,"Accounts","Account numbers",tag,["Platform","Followers or subscribers, start","End","Change","Growth","Profile visits","Website clicks from profile"],[[x]+([s,e] if sim else [None]*2)+[f'=IF(C{i}="","",C{i}-B{i})',f'=IF(OR(B{i}="",B{i}=0),"",D{i}/B{i})']+([v,w] if sim else [None]*2) for i,(x,s,e,v,w) in enumerate(ACC,5)]+[["Total","=SUM(B5:B6)","=SUM(C5:C6)","=SUM(D5:D6)",'=IF(B7=0,"",D7/B7)',"=SUM(F5:F6)","=SUM(G5:G6)"]],[14,18,12,11,11,14,24])
    for r in range(5,8):a.cell(r,5).number_format="0%"
    inputs(a,[c+str(r) for c in "BCFG" for r in(5,6)])
    head(ws,"Monthly report: November 2027" if sim else "Monthly report: [month]",tag,["Measure","Result","What it means"])
    E=f"5:E{last}"
    S=[("Posts published",f"=COUNT(Posts!E5:E{last})","0","Instagram posts and YouTube Shorts."),("Views",f"=SUM(Posts!E5:E{last})","#,##0","Times the posts were viewed on both platforms."),("Total of post reach, Instagram",f"=SUM(Posts!F5:F{last})","#,##0","Not unique people. One person can see several posts."),("Engagement rate by reach, Instagram",f'=IF(B7=0,"",SUMIF(Posts!B5:B{last},"Instagram",Posts!M5:M{last})/B7)',"0.0%","Likes, comments, shares and saves divided by total post reach."),("Average share of each Short viewed, %",f'=IF(SUMIF(Posts!B5:B{last},"YouTube",Posts!E5:E{last})=0,"",SUMPRODUCT(Posts!E5:E{last},Posts!K5:K{last})/SUMIF(Posts!B5:B{last},"YouTube",Posts!E5:E{last}))',"0","Weighted by views."),("Link clicks from posts",f"=SUM(Posts!L5:L{last})","#,##0","A click is not an inquiry."),("New followers and subscribers","=Accounts!D7","0","Net change on both platforms."),("Social inquiries","=Inquiries!B9","0","People who asked about service."),("Qualified inquiries","=Inquiries!C9","0","In the service area and asking for a service offered."),("Visits booked","=Inquiries!D9","0","A booking is not yet a sale."),("Visits completed, all customers","='Red tags'!B9","0","From every source, not only social media."),("Main shutoffs tagged","='Red tags'!C9","0","Found, tested and tagged."),("Tagged, percent of visits","='Red tags'!F9","0%","Goal: 100% of valves that can be tested safely.")]
    for i,(x,f,nf,w) in enumerate(S,5):
        ws.cell(i,1,x);c=ws.cell(i,2,f);c.number_format=nf;ws.cell(i,3,w)
        for j in(1,2,3):ws.cell(i,j).font=FT(size=11,bold=j==2);ws.cell(i,j).border=Border(bottom=thin)
    for c,w in zip("ABC",(40,14,62)):ws.column_dimensions[c].width=w
    wb.save(path)
report(O+"TANNERBROOK_NOVEMBER_REPORT_SAMPLE_DATA.xlsx",True);report(O+"MONTHLY_REPORT_TEMPLATE.xlsx",False)
# 4 report page, numbers calculated from content.py so the PDF and Excel match
ig=[M[d[0]] for d in D if d[1]==IG];yt=[M[d[0]] for d in D if d[1]==YT];tot=lambda L,i:sum(x[i] or 0 for x in L)
views=tot(ig,0)+tot(yt,0);reach=tot(ig,1);eng=sum(tot(ig,i) for i in(2,3,4,5));viewed=sum(x[0]*x[6] for x in yt)/tot(yt,0);clicks=tot(ig,7)+tot(yt,7);new=sum(a[2]-a[1] for a in ACC)
vis,tg,rep,nr=[sum(t[i] for t in TAGS) for i in(1,2,3,4)];iq,ql,bk=[sum(t[i] for t in INQ) for i in(1,2,3)]
assert vis==tg+rep+nr
sq="".join(f'<i class={"t" if i<tg else "s" if i<tg+rep else "u"}></i>' for i in range(vis))
per=lambda d:round((M[d][4]+M[d][5])/M[d][1]*1000)
row=lambda c,*a:"<tr>"+"".join(f"<td{' class=n' if i in c else ''}>{x}" for i,x in enumerate(a))
ft=lambda k:f'<div class=e><span>Prepared by Keybird Evasco · Concept project</span><span>{k} of 3</span></div>'
html=f'''<!doctype html><meta charset=utf8><title>Tannerbrook November 2027 sample report</title><link rel=stylesheet href=base.css><style>
@page{{size:Letter;margin:0}}body{{font:500 15px/1.45 B;color:var(--k)}}.g{{width:816px;height:1056px;padding:52px 60px 60px;position:relative;page-break-after:always;background:#fff;overflow:hidden}}.g:last-child{{page-break-after:auto}}
h1{{font-size:58px;color:var(--b);line-height:1}}h2{{font-size:36px;color:var(--b);margin:28px 0 8px;line-height:1}}.t{{background:var(--k);color:#fff;font:700 13px/1.35 B;padding:10px 14px;margin-bottom:26px}}
table{{width:100%;border-collapse:collapse;margin-top:8px}}td,th{{text-align:left;padding:8px;border-bottom:2px solid var(--l);vertical-align:top}}th{{background:var(--b);color:#fff;font-weight:700}}td.n,th.n{{text-align:right}}p{{margin:7px 0}}.c td,.c th{{padding:5px 8px}}.c h2{{margin-top:20px}}
.w{{display:grid;grid-template-columns:repeat(16,1fr);gap:7px;margin:18px 0 14px}}.w i{{aspect-ratio:1;border:3px solid var(--r)}}.w .t{{background:var(--r);padding:0;margin:0}}.w .s{{background:repeating-linear-gradient(45deg,var(--r) 0 4px,#fff 4px 9px)}}.w .u{{border-color:var(--l)}}
.k{{display:flex;gap:34px;font-size:15px}}.k b{{font:700 30px/1 H;display:block}}
.e{{position:absolute;left:60px;right:60px;bottom:26px;font-size:12px;color:#4a5068;display:flex;justify-content:space-between}}</style><body>
<div class=g><div class=t>SAMPLE DATA. Tannerbrook Plumbing is a fictional company. Every number is invented to show how a report would be explained.</div>
<h1>{tg} of {vis} homes have a red tag</h1><p style="font-size:18px;margin-top:14px">November 2027. The posts about finding the shutoff were the most saved. The habit behind them isn't complete yet: the goal is to tag every valve that can be tested safely.</p>
<div class=w>{sq}</div><div class=k><span><b>{tg} tagged</b>Found, tested and tagged</span><span><b>{rep} need repair</b>Too stiff or worn to test (striped)</span><span><b>{nr} not recorded</b>Nobody filled in the log (empty)</span></div>
<h2>Each week</h2><table><tr><th>Week<th class=n>Visits<th class=n>Tagged<th class=n>Need repair<th class=n>Not recorded<th class=n>Tagged, %{"".join(row((1,2,3,4,5),*t,f"{t[2]/t[1]:.0%}") for t in TAGS)}<tr style="font-weight:700"><td>Total<td class=n>{vis}<td class=n>{tg}<td class=n>{rep}<td class=n>{nr}<td class=n>{tg/vis:.0%}</table>
<p>These are visits from every source, not only social media.</p>{ft(1)}</div>
<div class="g c"><div class=t>SAMPLE DATA. Fictional company, invented numbers.</div>
<h2 style="margin-top:0">Social media this month</h2><table><tr><th>Measure<th class=n>Result<th>What it means{row((1,),"Views",f"{views:,}",f"{tot(ig,0):,} on Instagram and {tot(yt,0):,} on YouTube")}{row((1,),"Engagement rate, Instagram",f"{eng/reach:.1%}","Likes, comments, shares and saves, divided by reach")}{row((1,),"Average share of Shorts viewed",f"{viewed:.0f}%","Weighted by views")}{row((1,),"New followers and subscribers",new,"From "+str(sum(a[1] for a in ACC))+" to "+str(sum(a[2] for a in ACC)))}{row((1,),"Link clicks from posts",clicks,"A click is interest, not an inquiry")}</table>
<h2>From inquiry to booked visit</h2><table><tr><th>Source<th class=n>Inquiries<th class=n>Qualified<th class=n>Visits booked{"".join(row((1,2,3),*t) for t in INQ)}<tr style="font-weight:700"><td>Total<td class=n>{iq}<td class=n>{ql}<td class=n>{bk}</table><p><b>Qualified</b> means the person is in the service area and asked for a service the company offers. A booked visit is not yet a sale.</p>
<h2>What people used</h2><table><tr><th>Post<th>Result<th>What it may tell us{row((),"A pipe burst. Start here.",f"{per(24)} shares and saves per 1,000 reached, the best of the month","People keep emergency steps for later")}{row((),"Where's your shutoff? (Short)",f"{M[2][0]:,} views, and people watched {M[2][6]}% of it on average","A question they can't answer makes them stay")}{row((),"We don't leave until you can turn it off.",f"{M[15][7]} link clicks, the most of any post, but only {per(15)} shares and saves per 1,000 reached","Fewer people share it, but it may move them closer to booking")}</table>{ft(2)}</div>
<div class=g><div class=t>SAMPLE DATA. Fictional company, invented numbers.</div>
<h2 style="margin-top:0">What needs improvement</h2><table><tr><th>Issue<th>Evidence<th>Next step{row((),"Tags are sometimes not recorded",f"{nr} of {vis} visits have no entry","Add the question to the job form, so a visit can't be closed without an answer")}{row((),"Some valves can't be tested",f"{rep} of {vis} were too stiff or worn","Explain the choices in writing and follow up in one week")}{row((),"The visit video held attention least",f"People watched {M[18][6]}% of it on average, the lowest of eight Shorts","Start with the homeowner turning the valve")}</table>
<h2>Plan for December</h2><table><tr><th>Action<th>Owner<th>How we will judge it{row((),"1. Add the red tag question to the job form","Office manager","No visits without an entry")}{row((),"2. Post two more emergency checklists people can save","Social media manager","Shares and saves per 1,000 reached")}{row((),"3. Film three short shutoff stories, with permission","Plumbers and social media manager","Average share viewed")}{row((),"4. Follow up on the "+str(rep)+" valves that need repair","Owner","Customers contacted")}</table>
<h2>What this report can't prove</h2><p>One month is a starting point, not a trend. The posts may have helped people ask for a red tag, but the plumbers also offer it at each visit. Some callers may have seen a post without mentioning it. The reasons above are ideas to test, not proven causes.</p>{ft(3)}</div>'''
open("report.html","w",encoding="utf-8",newline="\n").write(html)
print("report",dict(views=views,reach=reach,rate=round(eng/reach,4),viewed=round(viewed,2),clicks=clicks,new=new,visits=vis,tagged=tg,inquiries=iq,booked=bk))
# 5 captions guide
o=["# Tannerbrook November 2027: Captions, Designs and Video Scripts","","**Company:** Tannerbrook Plumbing, Rockford, Illinois (**FICTIONAL**, portfolio concept)  ","**Status:** Drafts. A licensed plumber must approve technical content before any real use.","","Replace every [bracket] with a verified fact. Every caption ends with this line, because Illinois requires plumbing ads to include the license number:","",f"> {LIC}","","Confirm the exact license format with the client. Show the same line on screen in every video.","","## 1. Brand voice","","Tannerbrook sounds like a friendly neighbor who knows old houses.","","| Do | Avoid |","|---|---|","| Start with a moment people know: boxes, mystery keys, the big dinner | \"Is your home at risk?\" |","| Give one job that takes minutes | Ten tips in one caption |","| Make the joke about the house, never about the owner | Making new owners feel silly |","| Say when to stop and call | Telling people to force a valve or thaw a pipe with a flame |","","## 2. Visual style","","| Element | Direction |","|---|---|","| Idea | **The red tag.** The tag plumbers hang on the main shutoff also appears in the posts |","| Bathroom tile | A 135-pixel tile grid holds photos, numbers and progress squares |","| Cobalt `#2340C7` | Main color and numbered tiles |","| Tag red `#D92F24` | Tags and urgent steps only |","| Ink `#11162B`, tile white `#F3F6F5`, aqua `#CDE4E9` | Emergency posts; backgrounds; panels |","| Type | Barlow Condensed for headings, Barlow for text |","| People | A real person or real hands in every graphic. No cartoons, no AI-made people |","| Size | 1080 x 1350 pixels for posts; 1080 x 1920 for Shorts |","","Stock photos hold the place of real team and customer photos. A real client should replace them.","","## 3. Captions",""]
for d in D:
    o+=[f"### {day(d[0]).strftime('%A, %B')} {d[0]}: {d[3]}","",f"**{d[1]} · {d[5]} · {d[2]}**  ",f"**Headline:** {d[4]}  ",f"**Creative:** {d[6]}  ",f"**File:** {d[10]}",""]+["> "+x if x else ">" for x in cap(d).split("\n")]+["",f"**Call to action:** {d[8]}  "]+([f"**Alt text:** {ALT[d[10]]}"] if d[10] in ALT else [])+[""]
o+=["### Backup posts","","Four finished graphics wait in case an approval or video is late.","","| File | Headline | Use when | Alt text |","|---|---|---|---|"]+[f"| {f} | {h} | {w} | {ALT[f]} |" for _,h,f,w in BACK]
o+=["","## 4. Video scripts","","Video 1 is finished. For the others, film real employees and real homes, with written permission.",""]
for i,(t,w,ln,con,sc) in enumerate(V,1):
    o+=[f"### Video {i}: {t}","",f"**{w} · YouTube Short · {ln}**  ",f"{con}","","| Seconds | Shot | Spoken | On screen |","|---|---|---|---|"]+[f"| {a} | {b} | {c} | {e} |" for a,b,c,e in sc]+[""]
open("../../2_NOTES_AND_GUIDES/TANNERBROOK_NOVEMBER_CAPTIONS_AND_DESIGN.md","w",encoding="utf-8",newline="\n").write("\n".join(o))
