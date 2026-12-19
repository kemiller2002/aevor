import sys; sys.path.insert(0,'.')
from pathlib import Path
import aevor_model as m
a=m.load(Path('assumptions.json'))
base=m.digital_path(a,'base'); print('digital base',round(base['contribution_per_sale'],4),base['fixed_cash'],round(base['break_even_sales'],2))
cv=lambda v:m.as_case_value('base',v)
def be(x): return m.digital_path(x,'base')['break_even_sales']
def zbe(x): return m.staged_zine_path(x,'base')['break_even_sales']
print('--- digital base break-even: each creative line at its downside/upside value')
for k,item in a['creative_costs'].items():
    if k.startswith('_'): continue
    c=item['cost']
    if c['downside']==c['upside']: continue
    lo=be(m.with_override(a,('creative_costs',k,'cost'),cv(c['upside']))); hi=be(m.with_override(a,('creative_costs',k,'cost'),cv(c['downside'])))
    print(f"{k:30s} base {c['base']:>6} -> BE {lo:7.0f} (upside {c['upside']}) .. {hi:7.0f} (downside {c['downside']})  swing {hi-lo:6.0f}")
print('--- price 15/25:',round(be(m.with_override(a,('prices','core_pdf'),cv(15)))),round(be(m.with_override(a,('prices','core_pdf'),cv(25)))))
print('--- channel mix: all DTRPG / all itch / all direct')
for mix in ({'drivethrurpg_pdf':1},{'itch_pdf':1},{'direct_pdf':1},{'drivethrurpg_pdf':.4,'itch_pdf':.3,'direct_pdf':.3}):
    x=m.with_override(a,('paths','digital_first','channel_mix'),m.freeze(mix)); print(mix, round(be(x)))
x=m.with_override(a,('channels','drivethrurpg','platform_share'),0.30); print('DTRPG exclusive 70% royalty:',round(be(x)))
print('--- staged zine base',round(zbe(a),1))
z=a['paths']['staged_zine']
for k,item in z['creative_costs'].items():
    if k.startswith('_'): continue
    c=item['cost']
    if c['downside']==c['upside']: continue
    lo=zbe(m.with_override(a,('paths','staged_zine','creative_costs',k,'cost'),cv(c['upside']))); hi=zbe(m.with_override(a,('paths','staged_zine','creative_costs',k,'cost'),cv(c['downside'])))
    print(f"{k:30s} base {c['base']:>6} -> BE {lo:7.0f} .. {hi:7.0f} swing {hi-lo:6.0f}")
for p in (6,8,10,12): print('zine pdf price',p, round(zbe(m.with_override(a,('paths','staged_zine','prices','zine_pdf'),cv(p)))))
print('--- retail discount sensitivity (base)')
for d in (0.5,0.55,0.6): print(d, round(m.channel_contributions(m.with_override(a,('channels','retail','discount_to_distributor'),d),'base')['retail_bundle'],2))
print('--- crowdfunding goal: avg pledge incl shipping vs pledges only')
c100=m.crowdfunding_campaign(a,'base',100); print('avg incl shipping',c100['gross_pledged_incl_shipping']/100,'-> backers',8000/(c100['gross_pledged_incl_shipping']/100))
avg=0.6*50+0.4*20; print('avg pledges only',avg,'-> backers',8000/avg, 'cash result',round(m.crowdfunding_campaign(a,'base',8000/avg)['cash_result']))
g=m.crowdfunding_path(a,'base')['at_goal']; print('at-goal less creative fixed:', round(g['cash_result']+g['creative_fixed']))
print('fees check: pledges',round(g['gross_pledged_incl_shipping']-g['physical_backers']*14,2),'fees',round(g['platform_and_processing_fees'],2))
print('--- deck cost if non-poker (no posted price): n/a; cards per POD deck at $0.13:',0.13*60, '+2.90 =',0.13*60+2.9)
print('book+deck break check base@500: book',round(12.36*0.88,2),'+ MPC72@500 4.85 =',round(12.36*0.88+4.85,2))
print('base@1: 12.36+20.50=',12.36+20.50,' @100:',round(12.36*.97+8.35,2),' @250:',round(12.36*.93+6.75,2),' @1000:',round(12.36*.88+3.60,2))
print('upside@500: 8.35*.88+2.69=',round(8.35*.88+2.69,2),' @1000:',round(8.35*.88+1.94,2))
print('downside@500: 12.86+4.85=',round(12.86+4.85,2))
print('editing base: 60000*(0.035+0.015)=',60000*0.05,' downside',60000*0.085,' upside',60000*0.03)
