# python build_docs.py : builds the Excel files, captions guide and report page from content.py
import sys,datetime as dt
sys.path.insert(0,sys.argv[1]) if len(sys.argv)>1 else None
from content import *
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
G,Y,C="12372E","FFB629","FBF6EA";thin=Side(style="thin",color="D9DED8")
def day(d):return dt.date(2027,4,d)
def cap(d):return d[7]+"\n\n"+LIC
def sheet(wb,name,title,note,heads,rows,widths,first=False,h=None):
    ws=wb.active if first else wb.create_sheet();ws.title=name
    ws["A1"]=title;ws["A1"].font=Font(name="Arial",size=16,bold=True,color=G);ws["A2"]=note;ws["A2"].font=Font(name="Arial",size=10,italic=True,color="B63F22")
    for j,x in enumerate(heads,1):
        c=ws.cell(4,j,x);c.font=Font(name="Arial",size=10,bold=True,color="FFFFFF");c.fill=PatternFill("solid",fgColor=G);c.alignment=Alignment(wrap_text=True,vertical="center")
    for i,r in enumerate(rows,5):
        for j,x in enumerate(r,1):
            c=ws.cell(i,j,x);c.font=Font(name="Arial",size=10);c.alignment=Alignment(wrap_text=True,vertical="top");c.border=Border(bottom=thin)
            if isinstance(x,dt.date):c.number_format="mmm d, yyyy"
        if h:ws.row_dimensions[i].height=h
    for j,w in enumerate(widths):ws.column_dimensions[chr(65+j)].width=w
    ws.freeze_panes="A5";ws.row_dimensions[4].height=30;ws.sheet_view.showGridLines=False
    ws.page_setup.orientation="landscape";ws.page_setup.fitToWidth=1;ws.page_setup.fitToHeight=0;ws.sheet_properties.pageSetUpPr.fitToPage=True
    return ws
FIC="Concept project. Larkstead Heating & Air is a fictional company. Replace every [bracket] before real use."
O="../"
# 1 calendar
wb=Workbook()
ws=sheet(wb,"April 2027",'Larkstead Heating & Air: 30-Day Content Calendar',FIC,["Date","Day","Platform","Pillar","Topic","Headline or hook","Format","Creative direction","Caption","Call to action","Objective","File or asset","Status"],
 [[day(d[0]),day(d[0]).strftime("%a"),d[1],d[2],d[3],d[4],d[5],d[6],cap(d),d[8],d[9],d[10],"Draft"] for d in D],[13,6,11,16,24,28,17,32,62,28,18,24,12],True,190)
dv=DataValidation(type="list",formula1='"Draft,In review,Changes needed,Approved,Scheduled,Posted,On hold"');ws.add_data_validation(dv);dv.add("M5:M34");ws.auto_filter.ref="A4:M34"
pill=[(L,"Answer a homeowner question clearly","Shares, saves"),(S,"Explain what the company does and how a visit works","Profile visits, link clicks"),(J,"Show real work, with permission","Views, questions"),(T,"Show the people, license, process and approved reviews","Saves, comments, messages"),(P,"Connect to the weather and give a reason to book now","Link clicks, visit requests"),(E,"Take part in local life and gather topics","Comments, video ideas")]
sheet(wb,"Content mix","Content pillars and mix","The number of posts updates when the calendar changes.",["Pillar","Marketing purpose","What to watch","Posts in April"],[[a,b,c,f"=COUNTIF('April 2027'!$D$5:$D$34,A{i})"] for i,(a,b,c) in enumerate(pill,5)]+[["Total","","","=SUM(D5:D10)"]],[20,56,34,16])
sheet(wb,"Backup posts","Backup posts","Use these when an approval, photo or permission is missing.",["Topic","Hook","Format","Platform","Use when"],[["Where to find your filter size","Check the frame","Photo of hands","Facebook, Instagram","Any day"],["What the numbers on a thermostat mean","Set. Current. Schedule.","Photo of hands","Instagram","Any day"],["Storm safety reminder","Power out? Protect your people first.","Text graphic; follow local emergency guidance","Facebook","Only if approved the same day"],["What to tell us when you call","Room, sound, time","Photo post","Facebook","Missing review or job photo"]],[34,34,34,24,34])
wb.save(O+"LARKSTEAD_CONTENT_CALENDAR_APRIL_2027.xlsx")
# 2 tracker
wb=Workbook()
ws=sheet(wb,"Approvals","Post approvals",FIC+" Silence is not approval.",["Date","Platform","Post","Technical check needed","Permission needed","Approver","Approved on","Version","Status","Ready to schedule?"],
 [[day(d[0]),d[1],d[4],"Yes" if d[2] in(L,P,J) or d[0] in(19,23) else "No","Yes" if d[0] in(7,14,17,20,21,24,28) or "Video" in d[10] or "Story" in d[10] else "No","[Owner or service manager]",None,1,"Draft",f'=IF(AND(I{i}="Approved",G{i}<>""),"Yes","No")'] for i,d in enumerate(D,5)],[13,12,40,14,14,24,14,9,16,16],True)
dv=DataValidation(type="list",formula1='"Draft,In review,Changes needed,Approved,Scheduled,Posted,On hold"');ws.add_data_validation(dv);dv.add("I5:I34")
ws.conditional_formatting.add("J5:J34",FormulaRule(formula=['J5="Yes"'],fill=PatternFill("solid",bgColor="CFE8D5")))
ex=[[dt.datetime(2027,4,5,9,10),"Facebook message","AC repair","Yes",dt.datetime(2027,4,5,9,32)],[dt.datetime(2027,4,10,14,5),"Instagram message","Spring check","Yes",dt.datetime(2027,4,12,8,20)]]
ws=sheet(wb,"Inquiries","Inquiry log","Two sample rows, not real customers. Do not write addresses or payment details here.",["Received","Source","Service","In service area?","First reply","Minutes to reply","Within 60 minutes?","Next step","Owner","Result"],
 [(ex[i-5] if i<7 else [None]*5)+[f'=IF(OR(A{i}="",E{i}=""),"",ROUND((E{i}-A{i})*1440,0))',f'=IF(F{i}="","",IF(F{i}<=60,"Yes","No"))',"[Visit booked, estimate sent, not a fit]" if i<7 else None,"[Name]" if i<7 else None,"Sample" if i<7 else None] for i in range(5,65)],[19,20,18,14,19,14,16,30,14,16])
for r in range(5,65):ws.cell(r,1).number_format=ws.cell(r,5).number_format="mmm d, yyyy h:mm AM/PM"
ws["L4"]="Replies within 60 minutes";ws["L5"]='=IF(COUNT(F5:F64)=0,"",COUNTIF(F5:F64,"<=60")/COUNT(F5:F64))';ws["L5"].number_format="0%";ws.column_dimensions["L"].width=26;ws["L4"].font=ws["L5"].font=Font(name="Arial",size=11,bold=True,color=G)
sheet(wb,"Photo permission","Job photo and review permission log","Written permission comes before posting. Store the signed form in the company's own system.",["Date","Job reference (no address)","What is shown","Homeowner permission","Employee permission","Expires or can be withdrawn","Where the form is saved","Used in post"],[[None,"[Job no.]","[Outdoor unit, before and after]","[Yes / No]","[Yes / No]","[Date or on request]","[Link]","[Date]"]]+[[None]*8 for _ in range(20)],[13,26,32,20,20,24,26,14])
sheet(wb,"Access","Account access","Never store passwords here. Use role-based access and two-step login.",["Account","Who has access","Role","Two-step login on?","Date checked","Remove when"],[[a,"[Name]",r,"[Yes / No]",None,"Work ends or role changes"] for a,r in[("Facebook Page","Content and messages"),("Instagram","Content"),("LinkedIn Page","Content admin"),("Meta Business Suite","Scheduling and insights"),("Canva","Editor"),("Google Drive folder","Editor"),("CRM or inquiry form","View totals only")]],[26,24,26,18,16,28])
wb.save(O+"LARKSTEAD_WORKFLOW_TRACKER.xlsx")
# 3 report + template
def report(path,sim):
    wb=Workbook();tag="SAMPLE DATA. Every number is invented for a fictional company. It does not show real results." if sim else "Template. Enter your own numbers in the light yellow cells."
    ps=[d for d in D if d[0] in M];n=len(ps);last=4+n
    rows=[]
    for i,d in enumerate(ps,5):
        m=M[d[0]] if sim else (None,)*7
        rows.append([day(d[0]) if sim else None,d[1] if sim else None,d[2] if sim else None,d[4] if sim else None,d[5].split(",")[0] if sim else None,*m,f'=IF(G{i}="","",SUM(H{i}:K{i}))',f'=IF(OR(G{i}="",G{i}=0),"",M{i}/G{i})',f'=IF(OR(G{i}="",G{i}=0),"",(J{i}+K{i})/G{i}*1000)'])
    ws=wb.active;ws.title="Summary"
    p=sheet(wb,"Posts","Post results",tag,["Date","Platform","Pillar","Post","Format","Views","Reach","Reactions","Comments","Shares","Saves","Link clicks","Engagements","Engagement rate by reach","Shares + saves per 1,000 reached"],rows,[13,12,17,36,16,10,10,11,11,9,9,10,13,15,18])
    for r in range(5,last+1):
        p.cell(r,14).number_format="0.0%";p.cell(r,15).number_format="0"
        for c in range(6,13):
            p.cell(r,c).number_format="#,##0"
            if not sim:p.cell(r,c).fill=PatternFill("solid",fgColor="FFF6DC")
    inq=sheet(wb,"Inquiries","From social inquiry to booked visit",tag,["Source","Inquiries","Qualified","Visit or estimate requests","Visits booked","Qualified rate"],[[a]+([*b] if sim else [None]*4)+[f'=IF(OR(B{i}="",B{i}=0),"",C{i}/B{i})'] for i,(a,*b) in enumerate(INQ,5)]+[["Total"]+[f"=SUM({c}5:{c}8)" for c in "BCDE"]+['=IF(B9=0,"",C9/B9)']],[42,12,12,18,14,14])
    for r in range(5,10):inq.cell(r,6).number_format="0%"
    inq["A11"]="Replies within 60 minutes";inq["B11"]=21 if sim else None;inq["A12"]="Reply rate";inq["B12"]='=IF(B9=0,"",B11/B9)';inq["B12"].number_format="0%";inq["A13"]="Goal: 90%"
    acc=sheet(wb,"Accounts","Account numbers",tag,["Platform","Followers, start","Followers, end","Change","Growth","Profile visits","Website clicks from profile"],[[a]+([*b[:2]] if sim else [None]*2)+[f"=C{i}-B{i}",f'=IF(OR(B{i}="",B{i}=0),"",D{i}/B{i})']+([*b[2:]] if sim else [None]*2) for i,(a,*b) in enumerate([(FB,1240,1302,386,38),(IG,610,688,412,21),(LI,95,104,31,5)],5)]+[["Total","=SUM(B5:B7)","=SUM(C5:C7)","=SUM(D5:D7)",'=IF(B8=0,"",D8/B8)',"=SUM(F5:F7)","=SUM(G5:G7)"]],[14,16,16,11,11,14,24])
    for r in range(5,9):acc.cell(r,5).number_format="0.0%"
    ws["A1"]="Monthly report: April 2027" if sim else "Monthly report: [month]";ws["A1"].font=Font(name="Arial",size=16,bold=True,color=G);ws["A2"]=tag;ws["A2"].font=Font(name="Arial",size=10,italic=True,color="B63F22")
    S=[("Feed posts",f"=COUNT(Posts!F5:F{last})","0","Stories are not included."),("Views (formerly impressions)",f"=SUM(Posts!F5:F{last})","#,##0","LinkedIn still calls these impressions."),("Total of post reach",f"=SUM(Posts!G5:G{last})","#,##0","Not unique people. One person can see several posts."),("Engagements",f"=SUM(Posts!M5:M{last})","#,##0","Reactions, comments, shares and saves."),("Engagement rate by reach",'=IF(B7=0,"",B8/B7)',"0.0%","Engagements divided by total post reach."),("Link clicks from posts",f"=SUM(Posts!L5:L{last})","#,##0","A click is not an inquiry."),("New followers","=Accounts!D8","0","Net change on all three platforms."),("Profile visits","=Accounts!F8","#,##0",""),("Website clicks from profiles","=Accounts!G8","0",""),("Social inquiries","=Inquiries!B9","0","People who asked about service."),("Qualified inquiries","=Inquiries!C9","0","In the service area and asking for a service offered."),("Visit or estimate requests","=Inquiries!D9","0",""),("Visits booked","=Inquiries!E9","0","A booking is not yet a sale."),("Replies within 60 minutes","=Inquiries!B12","0%","Goal: 90%.")]
    for j,x in enumerate(["Measure","Result","What it means"],1):
        c=ws.cell(4,j,x);c.font=Font(name="Arial",size=10,bold=True,color="FFFFFF");c.fill=PatternFill("solid",fgColor=G)
    for i,(a,f,nf,t) in enumerate(S,5):
        ws.cell(i,1,a);b=ws.cell(i,2,f);b.number_format=nf;ws.cell(i,3,t)
        for j in(1,2,3):ws.cell(i,j).font=Font(name="Arial",size=11,bold=j==2);ws.cell(i,j).border=Border(bottom=thin)
    for c,w in zip("ABC",(34,14,60)):ws.column_dimensions[c].width=w
    ws.sheet_view.showGridLines=False;wb.save(path)
report(O+"LARKSTEAD_APRIL_REPORT_SAMPLE_DATA.xlsx",True);report(O+"MONTHLY_REPORT_TEMPLATE.xlsx",False)
# 4 captions guide
o=["# Larkstead April 2027: Captions, Designs and Video Scripts","","**Company:** Larkstead Heating & Air, Broken Arrow, Oklahoma (**FICTIONAL**, portfolio concept)  ","**Status:** Drafts. The owner or a licensed technician must approve technical content, prices and dates.","","Replace every [bracket] with a verified fact. Every feed caption ends with this line, because Oklahoma requires a mechanical contractor's license number on advertising:","",f"> {LIC}","","On stories and videos, show the same line on screen.","","## 1. Brand voice","","| Do | Avoid |","|---|---|","| Sound like a calm technician at the kitchen table | \"Beat the heat!!!\" |","| Say what we found and what it means | Scary warnings |","| Use may, can and worth checking | Diagnosing a system online |","| Admit what a service can't do | \"Never break down again\" |","| Name one next step | Three offers in one post |","","## 2. Visual style","","| Element | Direction |","|---|---|","| Idea | **The job photo.** Camera corners, marker notes and instant-photo frames remind people that Larkstead shows its work |","| Evergreen `#12372E` | Main color, panels, headings |","| Marigold `#FFB629` | Highlights, buttons, camera corners. Never small text on cream |","| Cream `#FBF6EA`, clay `#B63F22` | Backgrounds; notes and price badge |","| Type | Bricolage Grotesque for headings, Figtree for text, Covered By Your Grace for marker notes |","| Logo direction | Wordmark in Bricolage Grotesque with a small sunrise made from two camera corners. The samples use the plain wordmark |","| People | A real person in every graphic. No cartoons, no AI-made people |","| Size | 1080 x 1350 pixels for feed posts; 1080 x 1920 for stories and reels |","","Stock photos hold the place of real team and customer photos. A real client should replace them.","","## 3. Captions",""]
for d in D:
    o+=[f"### {day(d[0]).strftime('%A, %B')} {d[0]}: {d[3]}","",f"**{d[1]} · {d[5]} · {d[2]}**  ",f"**Headline:** {d[4]}  ",f"**Creative:** {d[6]}  ",f"**File:** {d[10]}",""]+["> "+x if x else ">" for x in (cap(d) if "Story" not in d[5] else d[7]).split("\n")]+["",f"**Call to action:** {d[8]}  "]+([f"**Alt text:** {ALT[d[10]]}"] if d[10] in ALT else [])+[""]
o+=["## 4. Video scripts","","Film real employees, real homes and real work. Get written permission first.",""]
for i,(t,w,ln,con,sc,ed,cta) in enumerate(V,1):
    o+=[f"### Video {i}: {t}","",f"**{w} · {ln}**  ",f"**Concept:** {con}","","| Seconds | Shot | Spoken | On screen |","|---|---|---|---|"]+[f"| {a} | {b} | {c} | {e} |" for a,b,c,e in sc]+["",f"**Editing:** {ed}  ",f"**Caption:** See the calendar entry above.  ",f"**Call to action:** {cta}",""]
o+=["## 5. Carousels","","| Carousel | Company | Slides | Use |","|---|---|---|---|","| 1. Five signs your AC needs attention | Larkstead | 7 | April 5 |","| 2. Why maintenance matters | Larkstead | 6 | April 16 |","| 3. Before you hire an HVAC contractor | Larkstead | 7 | April 19 |","| 4. Plumbing problems not to ignore | **Ridgeway Plumbing & Heating** (fictional, Dayton, Ohio) | 7 | Separate plumbing sample; not in this calendar |","| 5. Get your home ready for a service visit | Larkstead | 6 | April 27 |","","Larkstead does not offer plumbing, so the plumbing carousel uses the Ridgeway concept brand.",""]
open("../../2_NOTES_AND_GUIDES/LARKSTEAD_APRIL_CAPTIONS_AND_DESIGN.md","w",encoding="utf-8",newline="\n").write("\n".join(o))
# spoken words per script
import re
for v in V:print(v[0],v[2],len(re.findall(r"\w[\w'’]*"," ".join(s[2] for s in v[4]))),"words")
