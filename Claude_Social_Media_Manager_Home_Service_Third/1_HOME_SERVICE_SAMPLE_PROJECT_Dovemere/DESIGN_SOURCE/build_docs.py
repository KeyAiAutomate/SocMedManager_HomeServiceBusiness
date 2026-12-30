# python build_docs.py : builds the Excel files, captions guide and report page from content.py (needs openpyxl)
import datetime as dt
from content import *
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
B,R,A="42203F","7A4E77","DCCDF3";thin=Side(style="thin",color="C9D6D8");O="../"
FIC="Concept project. Dovemere Home Cleaning is a fictional company. Replace every [bracket] before real use."
cap=lambda x:x[7]+"\n\n"+LINE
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
ws=sheet(wb,"Launch calendar","Dovemere Home Cleaning: Launch Calendar, August 17 to September 16, 2027",FIC,["Date","Day","Platform","Pillar","Topic","Headline or hook","Format","Creative direction","Caption","Call to action","Objective","File","Status"],
 [[x[0],x[0].strftime("%a"),*x[1:7],cap(x),*x[8:11],"Draft"] for x in D],[13,6,11,17,24,28,18,32,62,28,18,24,12],True,190)
drop(ws,ST,f"M5:M{last}");ws.auto_filter.ref=f"A4:M{last}"
sheet(wb,"Content mix","Content pillars and mix","The number of posts updates when the calendar changes.",["Pillar","Purpose","What to watch","Posts"],[[a,b,c,f"=COUNTIF('Launch calendar'!$D$5:$D${last},A{i})"] for i,(a,b,c) in enumerate(PILL,5)]+[["Total","","",f"=SUM(D5:D{4+len(PILL)})"]],[22,56,34,10])
PH=[("1. Say hello",d(8,17),d(8,28),"People know the name and the counter card"),("2. Fill the calendar",d(8,31),d(9,3),"Prices approved, booking link working, 40 spots open"),("3. Open",d(9,7),d(9,11),"First homes cleaned, cards left, replies answered fast"),("4. Settle in",d(9,14),d(9,16),"Ask happy customers for a review or a referral")]
ws=sheet(wb,"Launch phases","Four launch phases","The post count updates when the calendar changes.",["Phase","Starts","Ends","What should be true by the end","Posts"],[[a,b,c,t,f"=COUNTIFS('Launch calendar'!$A$5:$A${last},\">=\"&B{i},'Launch calendar'!$A$5:$A${last},\"<=\"&C{i})"] for i,(a,b,c,t) in enumerate(PH,5)]+[["Total","","","","=SUM(E5:E8)"]],[24,14,14,54,10])
sheet(wb,"Backup posts","Backup posts","These four graphics are finished. Use one when an approval, video or permission is late.",["Topic","Headline","File","Use when"],[list(b) for b in BACK],[34,42,34,48])
wb.save(O+"DOVEMERE_LAUNCH_CALENDAR_2027.xlsx")
# 2 tracker
wb=Workbook();READY=[("Business name checked by a lawyer or the state","Owner"),("Insurance certificate on file","Owner"),("Prices and the not-included list approved","Owner"),("Booking link tested on a phone","Social media manager"),("Reply guide approved","Owner"),("Facebook Page and TikTok account owned by the company, with two-step login","Owner"),("Counter cards printed","Owner"),("Photo permission form reviewed","Owner"),("Phone covered on opening day","Office")]
ws=sheet(wb,"Before opening","Opening checklist",FIC+" Do not post the opening date until every line says Done.",["Item","Owner","Due","Status","Notes"],[[a,b,d(8,13),"Not started",None] for a,b in READY],[66,22,14,16,40],True)
drop(ws,'"Not started,In progress,Done"',"D5:D13")
for i,(a,f,nf) in enumerate([("Done",'=COUNTIF(D5:D13,"Done")',"0"),("Ready to announce?",'=IF(COUNTIF(D5:D13,"Done")=COUNTA(A5:A13),"Yes","Not yet")',"General")],5):
    ws.cell(i,7,a).font=FT(size=11,bold=True,color=B);c=ws.cell(i,8,f);c.font=FT(size=11,bold=True);c.number_format=nf
ws.column_dimensions["G"].width=22;ws.column_dimensions["H"].width=12
ws=sheet(wb,"Approvals","Post approvals","Silence is not approval.",["Date","Platform","Post","Owner must check facts?","Permission needed?","Approver","Approved on","Version","Status","Ready to schedule?"],
 [[x[0],x[1],x[4],"Yes" if x[2] in(C,T,O) else "No","Yes" if "Video" in x[10] and x[10] not in("Video 1","Video 3","Video 7") else "No","[Owner]",None,1,"Draft",f'=IF(AND(I{i}="Approved",G{i}<>""),"Yes","No")'] for i,x in enumerate(D,5)],[13,12,46,16,14,20,14,9,16,16])
drop(ws,ST,f"I5:I{last}");ws.conditional_formatting.add(f"J5:J{last}",FormulaRule(formula=['J5="Yes"'],fill=PatternFill("solid",bgColor="CFE8D5")))
ex=[["[Job 1]",dt.date(2027,9,7),"Facebook","Yes","Yes",None],["[Job 2]",dt.date(2027,9,8),"A neighbor or friend","Yes","Not yet",None]]
ws=sheet(wb,"First 40 homes","First 40 homes","Two sample rows. One row per first clean. Do not write names, addresses or entry codes here.",["Job number","Date","How they found us","Card left?","Booked again?","If no, why?","Result"],
 [(ex[i-5] if i<7 else [None]*6)+[f'=IF(A{i}="","Open spot",IF(E{i}="Yes","Booked again",IF(E{i}="No","One time only","Not decided")))'] for i in range(5,45)],[14,14,28,12,14,40,18])
drop(ws,'"Facebook,TikTok,A neighbor or friend,Google or the website"',"C5:C44");drop(ws,'"Yes,No"',"D5:D44");drop(ws,'"Yes,No,Not yet"',"E5:E44")
for i,(a,f,nf) in enumerate([("First cleans",'=COUNTA(A5:A44)',"0"),("Open spots",'=COUNTIF(G5:G44,"Open spot")',"0"),("Booked again",'=COUNTIF(G5:G44,"Booked again")',"0"),("Booked again, percent",'=IF(J5=0,"",J7/J5)',"0%"),("Cards left, percent",'=IF(J5=0,"",COUNTIF(D5:D44,"Yes")/J5)',"0%")],5):
    ws.cell(i,9,a).font=FT(size=11,bold=True,color=B);c=ws.cell(i,10,f);c.number_format=nf;c.font=FT(size=11,bold=True)
ws.column_dimensions["I"].width=24
ex=[[dt.datetime(2027,9,3,12,10),"Facebook message","First clean","Yes",dt.datetime(2027,9,3,12,25)],[dt.datetime(2027,9,4,20,5),"TikTok comment","Price","No",dt.datetime(2027,9,5,9,0)]]
ws=sheet(wb,"Inquiries","Inquiry log","Two sample rows, not real customers. Do not write addresses, entry codes or payment details here.",["Received","Source","Question","In service area?","First reply","Minutes to reply","Within 60 minutes?","Next step","Owner","Result"],
 [(ex[i-5] if i<7 else [None]*5)+[f'=IF(OR(A{i}="",E{i}=""),"",ROUND((E{i}-A{i})*1440,0))',f'=IF(F{i}="","",IF(F{i}<=60,"Yes","No"))',"[Booked, not a fit]" if i<7 else None,"[Name]" if i<7 else None,"Sample" if i<7 else None] for i in range(5,65)],[21,20,18,14,21,14,16,28,14,14])
for r in range(5,65):ws.cell(r,1).number_format=ws.cell(r,5).number_format="mmm d, yyyy h:mm AM/PM"
sheet(wb,"Photo permission","Photo, video and review permission","Written permission comes before posting. A booking is not permission to film a home.",["Date","Job number","What is shown","Homeowner permission","Employee permission","Can be withdrawn until","Where the form is saved","Used in post"],[[None,"[Job number]","[Kitchen counter and card]","[Yes / No]","[Yes / No]","[Date or on request]","[Link]","[Date]"]]+[[None]*8 for _ in range(20)],[13,16,34,20,20,24,26,14])
wb.save(O+"DOVEMERE_WORKFLOW_TRACKER.xlsx")
# 3 report and template
def report(path,sim):
    wb=Workbook();ws=wb.active;ws.title="Summary";tag="SAMPLE DATA. Every number is invented for a fictional company. It does not show real results." if sim else "Template. Enter your own numbers in the light purple cells."
    def inputs(w,cells):
        if not sim:
            for c in cells:w[c].fill=FILL("F1EAFB")
    p=sheet(wb,"Posts","Post results",tag+" Average watched is for TikTok.",["Date","Platform","Pillar","Post","Views","Reactions","Comments","Shares","Link clicks","Average watched, %","Engagements","Shares per 1,000 views"],
     [([x[0],x[1],x[2],x[4],*M[x[0]]] if sim else [None]*10)+[f'=IF(E{i}="","",SUM(F{i}:H{i}))',f'=IF(OR(E{i}="",E{i}=0),"",H{i}/E{i}*1000)'] for i,x in enumerate(D,5)],[13,12,18,46,10,11,11,9,10,12,13,14])
    if not sim:drop(p,'"Facebook,TikTok"',f"B5:B{last}")
    for r in range(5,last+1):
        p.cell(r,12).number_format="0"
        for c in range(5,12):p.cell(r,c).number_format="#,##0"
        p.cell(r,1).number_format="mmm d, yyyy"
    inputs(p,[c+str(r) for c in "ABCDEFGHIJ" for r in range(5,last+1)])
    q=sheet(wb,"Where customers came from","From first message to second visit",tag,["Source","Inquiries","Qualified","First cleans","Booked again","Booked again, percent"],[[a]+([*b] if sim else [None]*4)+[f'=IF(OR(D{i}="",D{i}=0),"",E{i}/D{i})'] for i,(a,*b) in enumerate(SRC,5)]+[["Total"]+[f"=SUM({c}5:{c}8)" for c in "BCDE"]+['=IF(D9=0,"",E9/D9)']],[32,12,12,14,14,16])
    for r in range(5,10):q.cell(r,6).number_format="0%"
    inputs(q,[c+str(r) for c in "BCDE" for r in range(5,9)])
    w=sheet(wb,"First cleans by week","First cleans by week",tag,["Week","First cleans","Booked again","Not decided","One time only","Cards left","Check"],[([*x] if sim else [f"Week {i-4}"]+[None]*5)+[f'=IF(B{i}="","",IF(AND(C{i}+D{i}+E{i}=B{i},F{i}<=B{i}),"OK","Numbers do not add up"))'] for i,x in enumerate(WK,5)]+[["Total"]+[f"=SUM({c}5:{c}8)" for c in "BCDEF"]+[""]],[26,12,14,12,14,12,24])
    inputs(w,[c+str(r) for c in "BCDEF" for r in range(5,9)])
    a=sheet(wb,"Accounts and hiring","New accounts and job applications",tag,["Platform","Followers, start","Followers, end","New followers","Job applications"],[[x]+([s,e] if sim else [None]*2)+[f'=IF(C{i}="","",C{i}-B{i})',dict(JOBS)[x] if sim else None] for i,(x,s,e) in enumerate(ACC,5)]+[["Total","=SUM(B5:B6)","=SUM(C5:C6)","=SUM(D5:D6)","=SUM(E5:E6)"]],[16,16,16,16,16])
    inputs(a,[c+str(r) for c in "BCE" for r in(5,6)])
    head(ws,"Launch report: August 17 to September 30, 2027" if sim else "Launch report: [dates]",tag,["Measure","Result","What it means"])
    W="'Where customers came from'!";K="'First cleans by week'!"
    Sx=[("First-clean spots",SPOTS if sim else None,"0","The number the team can clean well in the first month."),("First cleans completed",f"={K}B9","0","From every source, not only social media."),("Spots filled, percent",'=IF(OR(B5="",B5=0),"",B6/B5)',"0%",""),("Booked again",f"={K}C9","0","The best early sign that customers are happy."),("Booked again, percent",'=IF(B6=0,"",B8/B6)',"0%","Booked again divided by first cleans."),("Counter cards left, percent",f'=IF(B6=0,"",{K}F9/B6)',"0%","Goal: 100%."),("Inquiries",f"={W}B9","0","People who asked about a clean."),("Views, Facebook",f'=SUMIF(Posts!B5:B{last},"Facebook",Posts!E5:E{last})',"#,##0",""),("Views, TikTok",f'=SUMIF(Posts!B5:B{last},"TikTok",Posts!E5:E{last})',"#,##0","Many viewers may live far from Sun Prairie." if sim else "Many viewers may live outside the service area."),("Link clicks from posts",f"=SUM(Posts!I5:I{last})","0","A click is not a booking."),("New followers","='Accounts and hiring'!D7","0",""),("Job applications","='Accounts and hiring'!E7","0","")]
    for i,(x,f,nf,t) in enumerate(Sx,5):
        ws.cell(i,1,x);c=ws.cell(i,2,f);c.number_format=nf;ws.cell(i,3,t)
        for j in(1,2,3):ws.cell(i,j).font=FT(size=11,bold=j==2);ws.cell(i,j).border=Border(bottom=thin)
    inputs(ws,["B5"])
    for c,x in zip("ABC",(34,14,62)):ws.column_dimensions[c].width=x
    wb.save(path)
report(O+"DOVEMERE_LAUNCH_REPORT_SAMPLE_DATA.xlsx",True);report(O+"LAUNCH_REPORT_TEMPLATE.xlsx",False)
# 4 report page, numbers calculated from content.py so the PDF and Excel match
tot=lambda L,i:sum(x[i] for x in L)
fb=[M[x[0]] for x in D if x[1]==FB];tk=[M[x[0]] for x in D if x[1]==TT];vf,vt=tot(fb,0),tot(tk,0);clicks=tot(fb,4)+tot(tk,4)
inq,ql,fc,ag=[tot(SRC,i) for i in(1,2,3,4)];un,one,cards=[tot(WK,i) for i in(3,4,5)]
assert fc==tot(WK,1) and ag==tot(WK,2) and fc==ag+un+one
S0={a:b for a,*b in SRC};sh=lambda x:round(M[x][2]/M[x][0]*1000)
sq="".join(f'<i class={"t" if i<ag else "u" if i<ag+un else "o" if i<fc else "e"}></i>' for i in range(SPOTS))
row=lambda c,*a:"<tr>"+"".join(f"<td{' class=n' if i in c else ''}>{x}" for i,x in enumerate(a))
ft=lambda k:f'<div class=e><span>Prepared by Keybird Evasco · Concept project</span><span>{k} of 3</span></div>'
fic='<div class=t0>SAMPLE DATA. Fictional company, invented numbers.</div>'
html=f"""<!doctype html><meta charset=utf8><title>Dovemere launch sample report</title><link rel=stylesheet href=base.css><style>
@page{{size:Letter;margin:0}}body{{font:500 15.5px/1.45 B}}.g{{width:816px;height:1056px;padding:52px 60px 60px;position:relative;page-break-after:always;background:var(--w);overflow:hidden}}.g:last-child{{page-break-after:auto}}
h1{{font-size:46px;line-height:1.05}}h2{{font-size:29px;margin:30px 0 8px}}.t0{{background:var(--y);font:700 13px/1.35 B;padding:10px 16px;margin-bottom:26px;border-radius:20px}}
table{{width:100%;border-collapse:collapse;margin-top:8px}}td,th{{text-align:left;padding:8px;border-bottom:1px solid var(--l);vertical-align:top}}th{{background:var(--l);font-weight:700}}td.n,th.n{{text-align:right}}p{{margin:7px 0}}
.w{{display:grid;grid-template-columns:repeat(10,1fr);gap:9px 22px;margin:22px 0 16px;width:560px}}.w i{{width:36px;height:36px;border-radius:50%;border:3px solid var(--p)}}.w .t{{background:var(--p)}}.w .u{{background:var(--l)}}.w .o{{background:linear-gradient(90deg,var(--p) 50%,var(--w) 50%)}}.w .e{{border:3px dotted #b9a4bd;position:static}}
.k{{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;font-size:14.5px}}.k b{{font:400 25px/1.1 H;display:block}}
.e{{position:absolute;left:60px;right:60px;bottom:26px;font-size:12px;display:flex;justify-content:space-between}}</style><body>
<div class=g><div class=t0>SAMPLE DATA. Dovemere Home Cleaning is a fictional company. Every number is invented to show how a report would be explained.</div>
<h1>{fc} of 40 homes cleaned. {ag} have already booked again.</h1><p style="font-size:18px;margin-top:14px">Launch period: August 17 to September 30, 2027. Facebook brought the most first cleans. Neighbors sent fewer people, but most of them came back. TikTok brought views and job applications more than bookings.</p>
<div class=w>{sq}</div><div class=k><span><b>{ag} booked again</b>Full circle</span><span><b>{un} not decided</b>Light circle</span><span><b>{one} one time only</b>Half circle</span><span><b>{SPOTS-fc} spots open</b>Dotted circle</span></div>
<h2>Each week</h2><table><tr><th>Week<th class=n>First cleans<th class=n>Booked again<th class=n>Not decided<th class=n>One time only<th class=n>Cards left{"".join(row((1,2,3,4,5),*t) for t in WK)}<tr style="font-weight:700"><td>Total<td class=n>{fc}<td class=n>{ag}<td class=n>{un}<td class=n>{one}<td class=n>{cards}</table>
<p>"Booked again" shows what happened to the customers from that week, counted on September 30.</p>{ft(1)}</div>
<div class=g>{fic}<h2 style="margin-top:0">Where first customers came from</h2><table><tr><th>Source<th class=n>Inquiries<th class=n>Qualified<th class=n>First cleans<th class=n>Booked again{"".join(row((1,2,3,4),*t) for t in SRC)}<tr style="font-weight:700"><td>Total<td class=n>{inq}<td class=n>{ql}<td class=n>{fc}<td class=n>{ag}</table>
<p><b>Qualified</b> means the home is in the service area and the job is one the company does.</p>
<h2>Views and bookings are different</h2><table><tr><th>Platform<th class=n>Views<th class=n>First cleans<th class=n>Job applications<th>What it may tell us{row((1,2,3),"Facebook",f"{vf:,}",S0[FB][2],dict(JOBS)[FB],"Local homeowners use it to choose a company")}{row((1,2,3),"TikTok",f"{vt:,}",S0[TT][2],dict(JOBS)[TT],"Many viewers may live elsewhere. It may still help with hiring")}</table>
<h2>What people used</h2><table><tr><th>Post<th>Result<th>What it may tell us{row((),"Pick up your toaster. I'll wait. (TikTok)",f"{M[d(8,25)][0]:,} views, the most of any post","People enjoy a small surprise in a normal kitchen")}{row((),"The 10-minute school-night reset (Facebook)",f"{M[d(9,2)][3]} shares from {M[d(9,2)][0]:,} views","Useful lists get passed to other parents")}{row((),"40 homes. One month. Is yours one? (Facebook)",f"{M[d(9,3)][4]} link clicks, the most of any post","A clear limit and price gave people a reason to act")}</table>{ft(2)}</div>
<div class=g>{fic}<h2 style="margin-top:0">What needs improvement</h2><table><tr><th>Issue<th>Evidence<th>Next step{row((),"Open spots",f"{SPOTS-fc} of 40 first-clean spots were not filled","Post open days each Thursday")}{row((),"Two homes got no card",f"{cards} cards for {fc} first cleans","Pack the cards with the door supplies")}{row((),"People who haven't decided",f"{un} customers have not said yes or no","The owner calls each one within a week")}{row((),"The awkward questions video",f"People watched {M[d(9,15)][5]}% of it on average, the lowest of eight","Answer one question per video")}</table>
<h2>Plan for October</h2><table><tr><th>Action<th>Owner<th>How we will judge it{row((),"1. Ask happy customers to tell one neighbor","Owner","First cleans from neighbors")}{row((),"2. Post open days on Facebook every Thursday","Social media manager","Spots filled")}{row((),"3. Make one more toaster-style video each week","Social media manager","Average share watched")}{row((),"4. Use TikTok for the next hiring post","Owner, social media manager","Qualified applications")}</table>
<h2>What this report can't prove</h2><p>A launch is a short, unusual period. Some customers saw a post and also heard from a neighbor, but the log records only the source they named. The reasons above are ideas to test, not proven causes.</p>{ft(3)}</div>"""
open("report.html","w",encoding="utf-8",newline="\n").write(html)
print("report",vf,vt,clicks,inq,ql,fc,ag)
# 5 captions guide
o=["# Dovemere Launch 2027: Captions, Designs and Video Scripts","","**Company:** Dovemere Home Cleaning, Sun Prairie, Wisconsin (**FICTIONAL**, portfolio concept)  ","**Status:** Drafts. The owner must approve every price, promise and safety statement before any real use.","","Replace every [bracket] with a verified fact. Every caption ends with this line:","",f"> {LINE}","","Do not write \"insured\", \"bonded\" or \"background-checked\" until the owner shows the documents.","","## 1. Brand voice","","Dovemere sounds like a funny friend who happens to love a clean sink.","","| Do | Avoid |","|---|---|","| Joke about crumbs, toasters and missing shoes | Jokes about dirty homes or lazy parents |","| Say what is not included | \"Spotless, guaranteed!\" |","| Use small details: the sticky chair, the lost glove | \"We go above and beyond\" |","| Be serious about safety | Humor in the bleach post |","","## 2. Visual style","","| Element | Direction |","|---|---|","| Idea | **One wipe.** Photos appear inside the path of a cloth. In video, the cloth wipes in the next scene |","| Counter card | A plain card lists \"Your clean today\" and \"Not today\" |","| Plum `#42203F` | Text and dark backgrounds |","| Lilac `#DCCDF3`, lemon `#F4E55A`, paper `#FBFAFD` | Backgrounds and highlights |","| Type | Young Serif for headings, Karla for text |","| People | A real person or real hands in every graphic. No cartoons, no AI-made people |","| Size | 1080 x 1350 pixels for posts; 1080 x 1920 for TikTok |","","Stock photos hold the place of the real team. In one stock photo, the badge on the shirt was covered with a \"D\". A real company should show its own people, with permission.","","## 3. Captions",""]
for x in D:
    o+=[f"### {x[0].strftime('%A, %B')} {x[0].day}: {x[3]}","",f"**{x[1]} · {x[5]} · {x[2]}**  ",f"**Headline:** {x[4]}  ",f"**Creative:** {x[6]}  ",f"**File:** {x[10]}",""]+["> "+y if y else ">" for y in cap(x).split("\n")]+["",f"**Call to action:** {x[8]}  "]+([f"**Alt text:** {ALT[x[10]]}"] if x[10] in ALT else [])+[""]
o+=["### Backup posts","","Four finished graphics wait in case an approval or video is late.","","| File | Headline | Use when | Alt text |","|---|---|---|---|"]+[f"| {f} | {h} | {w} | {ALT[f]} |" for _,h,f,w in BACK]
o+=["","## 4. Video scripts","","Video 1 is finished. For the others, film real employees and real homes, with written permission. Keep family photos, mail, addresses and alarm panels out of the picture.",""]
for i,(t,w,ln,con,sc) in enumerate(V,1):
    o+=[f"### Video {i}: {t}","",f"**{w} · TikTok · {ln}**  ",f"{con}","","| Seconds | Shot | Spoken | On screen |","|---|---|---|---|"]+[f"| {a} | {b} | {c} | {e} |" for a,b,c,e in sc]+[""]
open("../../2_NOTES_AND_GUIDES/DOVEMERE_LAUNCH_CAPTIONS_AND_DESIGN.md","w",encoding="utf-8",newline="\n").write("\n".join(o))
