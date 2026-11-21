#!/usr/bin/env python3
"""Generate all RevCatch vertical landing pages."""

import os

BASE = open('/home/claude/verticals/_base.html').read()

def card(h, p):
    return f'<div class="prob-card"><h3>{h}</h3><p>{p}</p></div>'

def step_bullet(label, text):
    return f'<li><strong>{label}</strong> {text}</li>'

def call_line(who, text, is_caller=False):
    cls = 'caller' if is_caller else ''
    return f'<div class="call-line"><div class="who {cls}">{"Caller" if is_caller else "Mike"}</div>{text}</div>'

def sms(frm, text, you=False):
    cls = 'you' if you else ''
    label = 'You' if you else 'Mike'
    return f'<div class="sms-msg"><div class="from {cls}">{label}</div>{text}</div>'

def faq(q, a):
    return f'<div class="faq-item"><div class="faq-q">{q}</div><div class="faq-a">{a}</div></div>'

def detail(h, p):
    return f'<div class="detail-card"><h3>{h}</h3><p>{p}</p></div>'

def row(time, caller, col3, needs, status):
    return f'<tr><td>{time}</td><td>{caller}</td><td>{col3}</td><td>{needs}</td><td>{status}</td></tr>'

VERTICALS = [
  {'file':'hvac.html','accent':'#0A74DA','accent_dark':'#085DB0','accent_light':'rgba(10,116,218,0.12)','product_key':'hvac','page_title':'RevCatch — AI Phone Agent for HVAC Companies','hero_eyebrow':'AI Phone Agent for HVAC','hero_h1':"You're under a unit. <em>Mike's got the phone.</em>",'hero_sub':"Mike answers every call 24/7, qualifies the job, books it, and texts you the details while you finish the job you're on.",'video_id':'dQw4w9WgXcQ','prob_title':"You can't service equipment and handle calls at the same time.",'prob_cards':''.join([card('Lost while on the roof',"Every missed call is a competitor getting the job. Homeowners don't leave voicemails — they call the next guy."),card('After-hours = zero revenue',"Breakdowns happen on weekends and holidays. You're either missing calls or burning out taking them."),card('Dispatch chaos','Half your calls are status checks. Mike handles them so your dispatcher can focus on scheduling.'),card("No-shows and cancels",'Mike reminds customers, re-confirms, and captures the ones who\'d otherwise ghost.')]),'demo_h2':"Mike qualifies HVAC jobs — so you show up with the right parts.",'demo_sub':'No "what kind of system do you have?" when you get there. Mike asks first.','demo_bullets':''.join([step_bullet('System type:','Heat pump, gas furnace, mini-split, commercial RTU'),step_bullet('Problem:','Not cooling, not heating, strange noise, no power'),step_bullet('Last service:','Date and what was done'),step_bullet('Urgency:','Emergency or can it wait?')]),'biz_sample':'Valley HVAC','call_lines':''.join([call_line('','Thank you for calling Valley HVAC, this is Mike. What can I help you with today?',True),call_line('caller',"Yeah my AC stopped working, it's like 95 degrees in here."),call_line('',"I'm sorry to hear that — let's get someone out to you fast. What type of system do you have, do you know?",True),call_line('caller',"I think it's a Carrier, it's like 5 years old."),call_line('','Got it. And is the unit completely off or just not cooling? Can you hear it running?',True),call_line('caller',"It's running but blowing warm air."),call_line('','Perfect, that narrows it down. I\'ll get a tech out to you today. Can I get your address and best callback number?',True)]),'sms_lines':''.join([sms('mike','🔵 HVAC call: Sarah M · Carrier 5yr · blowing warm air · needs same-day · (661) 555-0124'),sms('you','A',you=True),sms('mike',"Got it. I'll let Sarah know a tech is on the way and ask for her address and gate code."),sms('you','Running about 2 hrs late today',you=True),sms('mike',"On it — I'll call Sarah now and let her know.")]),'col3':'System','stat1':'4 calls','stat2':'2 quotes','stat3':'1 job','table_rows':''.join([row('8:12 AM','Sarah M.','Carrier 5yr','No cooling — urgent','✓ Booked'),row('9:44 AM','Ramon V.','Gas furnace','Maintenance quote','Sent quote'),row('11:20 AM','Unknown','Unknown','General inquiry','Callback')]),'detail_cards':''.join([detail('Caller name + number','No more mystery calls.'),detail('System type & age','Show up with the right parts.'),detail('Problem description','Diagnose before you roll.'),detail('Full transcript','Every word, searchable.')]),'faq_h2':'Common questions about Mike for HVAC.','faq_items':''.join([faq('Does Mike work for residential and commercial?','Yes. You set the script and Mike asks whatever you need — system type, square footage, number of units.'),faq('What if a customer has an emergency?','Mike flags it urgent and texts you immediately. You can set a threshold — anything above it, he calls you directly.'),faq('Can I keep my current number?','Yes. Forward your existing number to Mike. No new hardware, no new SIM.'),faq('Does he speak Spanish?','Yes. Mike is fully bilingual — English and Spanish, automatically.'),faq('What if I already have a dispatcher?','Mike handles the overflow and after-hours. Your dispatcher stays focused on dispatch, not answering basic questions.')]),'cta_h2':"Stop losing jobs while you're on jobs.",'footer_vertical':'HVAC companies'},
]

os.makedirs('/home/claude/verticals', exist_ok=True)

for v in VERTICALS:
    html = BASE
    for key, val in v.items():
        if key == 'file': continue
        html = html.replace('{{' + key.upper() + '}}', str(val))
    out = f"/home/claude/verticals/{v['file']}"
    with open(out, 'w') as f:
        f.write(html)
    print(f'✓ {out}')

print(f'\nDone — {len(VERTICALS)} pages generated.')
