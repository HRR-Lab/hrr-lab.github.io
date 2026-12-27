const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm');
for(const [name,count] of Object.entries({'cmos-gate-lab':642,'residential-load-lab':25,'taillight-fsm':2,'solar':2,'emg':102})){
 const dir=__dirname+'/';
 const html=fs.readFileSync(dir+name+'.html','utf8');
 const code=[...html.matchAll(/<script>([^]*?)<\/script>/g)].map(m=>m[1]).join('\n');
 const fields={form:{}};
 for(const [,tag,id,attrs] of html.matchAll(/<(\w+) [^>]*?id="([^"]+)"([^>]*)>/g)){
  const value=attrs.match(/value="([^"]+)"/)?.[1];
  fields[id]={value,defaultValue:value,setAttribute(k,v){this[k]=v}};
 }
 const document={getElementById:k=>fields[k],querySelector:k=>fields[k.replace('#','')]};
 const blobs=new Map();
 const URL={createObjectURL(blob){const k='blob:'+Math.random();blobs.set(k,blob);return k},revokeObjectURL(k){blobs.delete(k)}};
 class Blob {constructor([text]){this.text=text}}
 vm.runInNewContext(code,{document,URL,Blob});
 const read=()=>{assert.equal(blobs.size,1);const data=blobs.get(fields.export.href).text;assert.equal(data,fields.rawData.value);return data};
 const csv=()=>read().split('\r\n');
 const base=read();
 assert.equal(csv().length,count);assert(!base.includes('NaN'));
 if(fields.step){for(let n=0;n<15;n++)fields.step.onclick();assert.equal(csv().length,17)}
 else if(fields.control){fields.control.value=69;fields.control.oninput()}
 else if(fields.gate){fields.gate.value='INV';fields.form.oninput();assert(fields.b.disabled)}
 else{fields.units.value=6;fields.form.oninput()}
 assert.notEqual(read(),base);
 assert(csv().every(row=>row.split(',').length===csv()[0].split(',').length));
 fields.reset.onclick();assert.equal(read(),base);
 console.log(name,'PASS export, control, reset and column counts');
}
