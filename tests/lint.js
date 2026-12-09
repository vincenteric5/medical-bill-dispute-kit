const fs=require('fs');const dir='C:/Users/vince/repos/bill-helper/data/states/';
const ON={ground_ambulance:['protected','partial'],charity_care:['mandate','partial'],credit_reporting:['ban','partial'],itemized_bill:['required','on_request'],collections_limits:['yes']};
const FIELDS=Object.keys(ON);let all=[],issues=[];
for(const g of ['A','B','C','D','E']){const a=JSON.parse(fs.readFileSync(dir+'group-'+g+'.json','utf8'));for(const s of a){s._group=g;all.push(s);}}
const seen=new Set();for(const s of all){if(seen.has(s.state))issues.push('dup '+s.state);seen.add(s.state);
 for(const f of FIELDS){const x=s[f];if(!x){issues.push(s.state+' missing '+f);continue;}
  const on=ON[f].includes(x.status);
  if(!['verified','likely','unknown'].includes(x.confidence))issues.push(s.state+' '+f+' bad confidence '+x.confidence);
  if((on||x.status==='pending')&&!/^https?:\/\//.test(x.url||''))issues.push(s.state+' '+f+' '+x.status+' without http url ('+x.confidence+')');
  if(on&&x.confidence==='unknown')issues.push(s.state+' '+f+' ON with confidence unknown');
  if(on&&/2027|not yet in (force|effect)|takes effect|effective (on )?(January|July)|starts? (on )?(January|July)/i.test(x.summary||''))issues.push(s.state+' '+f+' FUTURE? '+(x.summary||'').slice(0,90));
  if(!['protected','partial','none','unknown','mandate','ban','required','on_request','yes','pending'].includes(x.status))issues.push(s.state+' '+f+' bad status '+x.status);
  if((x.summary||'').split(' ').length>60)issues.push(s.state+' '+f+' long summary');
 }
 if(!s.complaint||!s.complaint.agency)issues.push(s.state+' no complaint agency');
}
console.log('states',all.length,'on-fields',all.reduce((n,s)=>n+FIELDS.filter(f=>ON[f].includes((s[f]||{}).status)).length,0));
const hard=issues.filter(i=>!/FUTURE\?/.test(i));console.log(issues.join('\n'));if(hard.length){console.error('lint FAILED: '+hard.length+' hard issue(s)');process.exit(1);}console.log('lint exit 0');
