from pathlib import Path
from xml.sax.saxutils import escape
import re

W,H=920,440
STYLE='''text{font-family:"Inter","PingFang SC","Microsoft YaHei",sans-serif;fill:#1d2924}.eyebrow{font-family:Consolas,monospace;font-size:11px;letter-spacing:.12em;fill:#667268}.title{font-size:27px;font-weight:600}.sub{font-size:13px;fill:#667268}.label{font-size:14px;font-weight:600}.tiny{font-family:Consolas,monospace;font-size:10px;fill:#667268}.card{fill:#faf7ef;stroke:#c9c2b2}.accent{fill:none;stroke:#c36536;stroke-width:2.2}.line{fill:none;stroke:#1d4b3a;stroke-width:1.5}'''

def svg(title,desc,body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-labelledby="t d"><title id="t">{escape(title)}</title><desc id="d">{escape(desc)}</desc><style>{STYLE}</style><rect width="{W}" height="{H}" fill="#f2eee5"/><g fill="none" stroke="#1d4b3a" stroke-width="1" opacity=".10"><path d="M-30 360C100 310 170 350 280 285s190-70 280-10 190 80 300 20"/><path d="M-30 392C100 342 170 382 280 317s190-70 280-10 190 80 300 20"/><path d="M-30 424C100 374 170 414 280 349s190-70 280-10 190 80 300 20"/></g>{body}</svg>'

def box(x,y,w,a,b):
    return f'<rect class="card" x="{x}" y="{y}" width="{w}" height="92" rx="3"/><text class="label" x="{x+16}" y="{y+30}">{escape(a)}</text><text class="tiny" x="{x+16}" y="{y+54}">{escape(b)}</text>'

def flow(e,t,s,steps,note):
    body=f'<text class="eyebrow" x="42" y="38">{escape(e)}</text><text class="title" x="42" y="76">{escape(t)}</text><text class="sub" x="42" y="100">{escape(s)}</text>'
    for i,(a,b) in enumerate(steps):
        x=48+i*220; body+=box(x,190,190,a,b)
        if i<3:
            body+=f'<path class="accent" d="M{x+191} 236H{x+210}"/><path class="accent" d="M{x+200} 228l10 8-10 8"/>'
    return body+f'<text class="tiny" x="42" y="390">{escape(note)}</text>'

D={
 'team-convoy':{'zh':('TEAM / 06','团建多车协同','人、物资和返程点名分开',[('集合','主集合点'),('车长','每车指定'),('物资','集中一车'),('返程','按车点名')],'示意图：多车团队先定车长和物资车。'),'en':('TEAM / 06','Team convoy','People, supplies and return check-in are separate',[('Meet','Main point'),('Lead','One per car'),('Supplies','One vehicle'),('Return','Check by car')],'Schematic: assign a lead and a supply vehicle.')},
 'sunrise-timeline':{'zh':('TIME / 07','日出摄影时间轴','从日出倒推，不从酒店出发倒推',[('03:50','出发'),('04:40','停车'),('05:10','步行'),('05:30','日出')],'示意图：停车、步行、器材都计入时间。'),'en':('TIME / 07','Sunrise photography timeline','Work backwards from sunrise',[('03:50','Depart'),('04:40','Park'),('05:10','Walk'),('05:30','Sunrise')],'Schematic: parking, walking and gear all count.')},
 'winter-turnaround':{'zh':('TIME / 08','冬季徒步折返轴','最晚折返比预计完成更重要',[('07:00','出发'),('09:00','入口'),('13:30','折返'),('16:30','接应')],'示意图：天黑、降温和接应纳入返程。'),'en':('TIME / 08','Winter hiking turnaround','Latest turnaround matters more than estimated finish',[('07:00','Depart'),('09:00','Trailhead'),('13:30','Turnaround'),('16:30','Pickup')],'Schematic: darkness, cold and pickup belong in the plan.')},
 'station-transfer':{'zh':('ARRIVAL / 09','机场 / 车站接驳流程','出口、装车和酒店入口都要确认',[('到达','航班/车次'),('出口','会合'),('装车','人数/装备'),('送达','酒店/雪场')],'示意图：延误时约定等待窗口。'),'en':('ARRIVAL / 09','Airport / station transfer','Exit, loading and hotel access must be confirmed',[('Arrive','Flight/train'),('Exit','Meet'),('Load','People/gear'),('Drop','Hotel/resort')],'Schematic: agree a waiting window for delays.')},
 'chongli-stay':{'zh':('STAY / 10','崇礼住宿选择','住哪里决定每天怎么滑',[('城区','餐饮多'),('太子城','高铁近'),('太舞','小镇住宿'),('雪场','雪道近')],'示意图：住宿位置影响每天接驳。'),'en':('STAY / 10','Chongli stay choice','Where you stay shapes the ski day',[('Town','Dining'),('Taizicheng','HSR close'),('Thaiwoo','Resort town'),('Resort','Slopes close')],'Schematic: stay location shapes daily transfers.')},
 'bashang-season':{'zh':('SEASON / 11','坝上季节与道路','同一坝上，不同季节不是同一产品',[('夏季','草原/湿地'),('秋季','光线/摄影'),('降雪后','道路确认'),('冬季','单区/少移动')],'示意图：实际道路和开放状态以当天为准。'),'en':('SEASON / 11','Bashang seasons and roads','One Bashang, not one product in every season',[('Summer','Grass/wetland'),('Autumn','Light/photo'),('After snow','Road check'),('Winter','One base')],'Schematic: check local roads and opening.')},
 'datong-two-day':{'zh':('ROUTE / 12','大同两日结构','一天一个方向，不给返程添堵',[('Day 1','云冈/古城'),('住宿','市区/古城'),('Day 2','悬空寺/恒山'),('返程','车站/下一站')],'示意图：按开放和返程时间调整。'),'en':('ROUTE / 12','Datong two-day structure','One direction per day',[('Day 1','Yungang/old city'),('Stay','Town/old city'),('Day 2','Hanging Temple/Hengshan'),('Return','Station/next stop')],'Schematic: adjust to opening and return times.')},
 'beijing-datong':{'zh':('ROUTE / 13','北京—大同道路距离','约 340–350 km，按节点分段',[('北京','0 km'),('张家口方向','约 180–200 km'),('大同','约 340–350 km'),('返程','留出缓冲')],'示意图：道路里程参考，不是导航。'),'en':('ROUTE / 13','Beijing–Datong road distance','Approx. 340–350 km, broken into nodes',[('Beijing','0 km'),('Zhangjiakou','Approx. 180–200 km'),('Datong','Approx. 340–350 km'),('Return','Allow buffer')],'Schematic: distance reference, not navigation.')},
 'beijing-zhangjiakou':{'zh':('ROUTE / 14','北京—张家口分叉','崇礼和坝上是两个方向',[('北京','0 km'),('张家口','约 200 km'),('崇礼','约 220–240 km'),('坝上','约 230–250 km')],'示意图：不要硬塞同一天。'),'en':('ROUTE / 14','Beijing–Zhangjiakou fork','Chongli and Bashang are different directions',[('Beijing','0 km'),('Zhangjiakou','Approx. 200 km'),('Chongli','Approx. 220–240 km'),('Bashang','Approx. 230–250 km')],'Schematic: do not force both into one day.')},
 'station-chongli':{'zh':('TRANSFER / 15','张家口站—崇礼三段','车站、酒店、雪场是三段',[('张家口站','高铁到达'),('酒店','放行李'),('雪场','当日接驳'),('返程','车站/酒店')],'示意图：站到酒店和酒店到雪场分开算。'),'en':('TRANSFER / 15','Zhangjiakou station–Chongli','Station, hotel and resort are three legs',[('Station','HSR arrival'),('Hotel','Drop luggage'),('Resort','Day transfer'),('Return','Station/hotel')],'Schematic: count legs separately.')},
 'safety-boundaries':{'zh':('SAFETY / 16','安全责任边界','司机、领队、队员和保险各管什么',[('司机','车辆/道路'),('领队','路线/队员'),('队员','装备/体力'),('保险','救援/医疗')],'示意图：车辆不是救援或领队。'),'en':('SAFETY / 16','Safety responsibility boundaries','Driver, leader, team and insurance have different jobs',[('Driver','Vehicle/road'),('Leader','Route/team'),('Team','Gear/fitness'),('Insurance','Rescue/medical')],'Schematic: a vehicle is not rescue or guiding.')},
 'charter-process':{'zh':('PROCESS / 17','包车服务流程','先确认结构，再确认车辆和价格',[('需求','人数/装备'),('结构','起终点/时间'),('车辆','车型/装载'),('确认','价格/等待')],'示意图：没有结构，报价只能是区间。'),'en':('PROCESS / 17','Charter service process','Confirm structure before vehicle and price',[('Brief','People/gear'),('Structure','Points/time'),('Vehicle','Type/load'),('Confirm','Price/wait')],'Schematic: without a brief, a quote is only a range.')},
 'gear-load':{'zh':('LOAD / 18','不同活动的装载重点','露营、骑行、摄影不是同一套装载',[('露营','帐篷/桌椅'),('骑行','自行车/工具'),('摄影','脚架/器材'),('滑雪','雪板/雪鞋')],'示意图：按装备体积和固定方式选车。'),'en':('LOAD / 18','Loading by activity','Camping, cycling and photography load differently',[('Camping','Tent/table'),('Cycling','Bike/tools'),('Photo','Tripod/gear'),('Ski','Skis/boots')],'Schematic: choose by gear volume and fixing.')},
 'pet-child':{'zh':('CHECK / 19','宠物与儿童乘车检查','安全座椅、宠物笼和清洁要提前说',[('儿童座椅','身高/固定'),('宠物笼','尺寸/通风'),('清洁','毛发/异味'),('政策','车型/供应商')],'示意图：政策因车辆和供应商而异。'),'en':('CHECK / 19','Pet and child transport check','Child seats, pet crates and cleaning must be agreed',[('Child seat','Size/fixing'),('Pet crate','Size/vent'),('Cleaning','Hair/odour'),('Policy','Vehicle/supplier')],'Schematic: policies vary by vehicle and supplier.')},
}
for name,data in D.items():
 for lang in ('zh','en'):
  e,t,s,steps,note=data[lang]
  p=Path('public/diagrams')/lang/(name+'.svg'); p.write_text(svg(t,s,flow(e,t,s,steps,note)))

# Insert into article tops by slug.
M={
 '/guides/beijing-team-building-outdoor-transportation/':('team-convoy','团建多车协同','示意图：多车团队先定车长和物资车。','Team convoy diagram','Schematic: assign a lead and a supply vehicle.'),
 '/guides/beijing-photography-sunrise-transportation/':('sunrise-timeline','日出摄影时间轴','示意图：停车、步行、器材都计入时间。','Sunrise photography timeline','Schematic: parking, walking and gear all count.'),
 '/guides/beijing-winter-hiking-transportation/':('winter-turnaround','冬季徒步折返轴','示意图：天黑、降温和接应纳入返程。','Winter hiking turnaround','Schematic: darkness, cold and pickup belong in the plan.'),
 '/services/beijing-station-airport-transfer/':('station-transfer','机场 / 车站接驳流程','示意图：延误时约定等待窗口。','Airport / station transfer flow','Schematic: agree a waiting window for delays.'),
 '/guides/chongli-hotel-to-ski-resorts/':('chongli-stay','崇礼住宿选择','示意图：住宿位置影响每天接驳。','Chongli stay choice','Schematic: stay location shapes daily transfers.'),
 '/guides/bashang-road-and-season-guide/':('bashang-season','坝上季节与道路','示意图：实际道路和开放状态以当天为准。','Bashang seasons and roads','Schematic: check local roads and opening.'),
 '/guides/datong-two-day-transportation/':('datong-two-day','大同两日结构','示意图：按开放和返程时间调整。','Datong two-day structure','Schematic: adjust to opening and return.'),
 '/routes/beijing-to-datong/':('beijing-datong','北京—大同道路距离','示意图：道路里程参考，不是导航。','Beijing–Datong road distance','Schematic: distance reference, not navigation.'),
 '/routes/beijing-to-zhangjiakou/':('beijing-zhangjiakou','北京—张家口分叉','示意图：不要硬塞同一天。','Beijing–Zhangjiakou fork','Schematic: do not force both into one day.'),
 '/routes/zhangjiakou-station-to-chongli/':('station-chongli','张家口站—崇礼三段','示意图：站到酒店和酒店到雪场分开算。','Zhangjiakou station–Chongli','Schematic: count legs separately.'),
 '/guides/outdoor-safety-and-insurance/':('safety-boundaries','安全责任边界','示意图：车辆不是救援或领队。','Safety responsibility boundaries','Schematic: a vehicle is not rescue or guiding.'),
 '/services/beijing-outdoor-charter/':('charter-process','包车服务流程','示意图：没有结构，报价只能是区间。','Charter service process','Schematic: without a brief, a quote is only a range.'),
 '/guides/outdoor-gear-transport-checklist/':('gear-load','不同活动的装载重点','示意图：按装备体积和固定方式选车。','Loading by activity','Schematic: choose by gear volume and fixing.'),
 '/services/beijing-pet-friendly-charter/':('pet-child','宠物与儿童乘车检查','示意图：政策因车辆和供应商而异。','Pet and child transport check','Schematic: policies vary.'),
}
def insert(folder,slug,src,alt,cap):
 for p in Path(folder).glob('*.md'):
  s=p.read_text(); m=re.match(r'^---\s*\n(.*?)\n---\s*\n?(.*)$',s,re.S)
  if not m: continue
  fm,body=m.group(1),m.group(2)
  sm=re.search(r'(?m)^\s*"slug":\s*"([^"]+)"',fm) or re.search(r'(?m)^slug:\s*"?([^"\n]+)"?',fm)
  if not sm or sm.group(1).strip()!=slug: continue
  if src in s: return 0
  p.write_text('---\n'+fm+'\n---\n\n'+f'![{alt}]({src})\n\n*{cap}*\n\n'+body.strip()+'\n')
  return 1
 return 0
count=0
for slug,(name,zalt,zcap,ealt,ecap) in M.items():
 count+=insert('src/content/articles',slug,f'/diagrams/zh/{name}.svg',zalt,zcap)
 count+=insert('src/content/articles-en',slug,f'/diagrams/en/{name}.svg',ealt,ecap)
print('diagram pairs',len(D)*2,'inserted',count)
