const fs=require('fs');const dir='C:/Users/vince/repos/bill-helper/data/states/';
const ON={ground_ambulance:['protected','partial'],charity_care:['mandate','partial'],credit_reporting:['ban','partial'],itemized_bill:['required','on_request'],collections_limits:['yes']};
let all=[];for(const g of ['A','B','C','D','E'])all.push(...JSON.parse(fs.readFileSync(dir+'group-'+g+'.verified.json','utf8')));
all.sort((a,b)=>a.state.localeCompare(b.state));
let on=0,pend=0,issues=[];const seen=new Set();
for(const s of all){if(seen.has(s.state))issues.push('dup '+s.state);seen.add(s.state);delete s._group;
 if(!s.name)issues.push(s.state+' missing name');
 for(const f in ON){const x=s[f];if(!x){issues.push(s.state+' missing '+f);continue;}
  if(ON[f].includes(x.status)){on++;if(!/^https?:\/\//.test(x.url||''))issues.push(s.state+' '+f+' ON no http url');if(x.confidence==='unknown')issues.push(s.state+' '+f+' ON unknown conf');}
  if(x.status==='pending'){pend++;if(!x.effective)issues.push(s.state+' '+f+' pending no effective');if(!/^Not yet in force/.test(x.summary||''))issues.push(s.state+' '+f+' pending summary prefix');}
  if(!['protected','partial','none','unknown','mandate','ban','required','on_request','yes','pending'].includes(x.status))issues.push(s.state+' '+f+' bad status '+x.status);
  if(/\u2014/.test(JSON.stringify(x)))issues.push(s.state+' '+f+' emdash');
 }}
if(issues.length){console.error(issues.join('\n'));console.error('merge FAILED, states.json not written');process.exit(1);}
fs.writeFileSync('C:/Users/vince/repos/bill-helper/data/states.json',JSON.stringify(all));
console.log('states',all.length,'on',on,'pending',pend,'bytes',fs.statSync('C:/Users/vince/repos/bill-helper/data/states.json').size);console.log(issues.join('\n')||'no issues');
const wa=all.find(s=>s.state==='WA');console.log('WA ground:',wa.ground_ambulance.cite,wa.ground_ambulance.url);
const ca=all.find(s=>s.state==='CA');console.log('CA charity:',ca.charity_care.cite,ca.charity_care.url,'|',ca.charity_care.threshold);
