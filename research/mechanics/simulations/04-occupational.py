"""Synthetic occupational task experiment; Python standard library."""
import random, collections
ATTR = "Strength Coordination Constitution Reasoning Awareness Will Presence Empathy".split()
# Each occupation has five primary task families; two contexts per family.
GROUPS = {
"physician surgeon nurse dentist veterinarian pharmacist": "Reasoning:diagnose Coordination:treat Awareness:inspect Empathy:reassure Will:manage-crisis",
"detective police-officer customs-inspector security-guard private-investigator": "Awareness:observe Reasoning:infer Empathy:interview Will:resist-pressure Coordination:restrain",
"mechanic machinist electrician plumber carpenter engineer": "Reasoning:diagnose Coordination:assemble Awareness:inspect Strength:move-material Constitution:work-shift",
"chauffeur pilot railway-engineer sailor truck-driver": "Coordination:control-vehicle Awareness:detect-hazard Reasoning:plan-route Will:respond-emergency Constitution:maintain-watch",
"banker accountant shopkeeper salesman insurance-agent": "Reasoning:calculate Awareness:check-records Presence:present Empathy:read-client Will:resist-pressure",
"journalist editor professor archaeologist librarian mathematician": "Reasoning:analyze Awareness:find-evidence Presence:explain Empathy:interview Will:persist",
"musician actor dancer stage-magician radio-announcer": "Coordination:perform Presence:engage Awareness:monitor-cues Empathy:read-audience Will:recover-error",
"farmer rancher laborer dockworker miner firefighter": "Strength:move-load Constitution:sustain-work Coordination:operate-tools Awareness:detect-danger Will:respond-crisis",
"cook housekeeper caretaker tailor barber": "Coordination:prepare Awareness:inspect Constitution:sustain-work Empathy:serve Reasoning:plan",
"priest minister missionary politician negotiator": "Presence:address-group Empathy:counsel Reasoning:evaluate Will:maintain-position Awareness:notice-reaction",
"soldier officer gangster occultist artifact-specialist supernatural-hunter": "Coordination:execute-technique Awareness:detect-threat Reasoning:plan Will:resist-threat Presence:coordinate-group",
}
def tasks():
    for occupations, families in GROUPS.items():
        for occupation in occupations.split():
            for family in families.split():
                attr, action = family.split(":")
                for context, difficulty in [("uncertain",9),("demanding",11)]:
                    yield occupation, attr, action, context, difficulty
def run():
    rng=random.Random(1927)
    rows=list(tasks())
    print("occupations",len({r[0] for r in rows}),"tasks",len(rows))
    print("coverage",dict(collections.Counter(r[1] for r in rows)))
    for name,a,s in [("untrained",0,0),("trained",0,2),("expert",0,4),("gifted-untrained",2,0),("limited-expert",-1,4)]:
        for weight in (1,2):
            exact=sum(sum(i+j+a*weight+s>=r[4] for i in range(1,7) for j in range(1,7))/36 for r in rows)/len(rows)
            hits=sum(rng.randint(1,6)+rng.randint(1,6)+a*weight+s>=r[4] for r in rows for _ in range(1000))
            print(name,weight,round(exact*100,3),round(hits/len(rows)/10,3))
if __name__=="__main__": run()
