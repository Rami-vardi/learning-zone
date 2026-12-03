export const labels = {cat:'Cat',coffee:'Coffee cup',rocket:'Rocket launch',astronaut:'Astronaut',camera:'Photographer',bricks:'Brick wall'};
export function photo(name) {
 if (!Object.hasOwn(labels,name)) throw Error('Unknown approval photo.');
 const img=document.createElement('img');
 img.src=new URL('./photos/'+name+'.webp',import.meta.url).href;
 img.alt=labels[name]; img.width=192; img.height=144;
 return img;
}
export async function call(endpoint,key,op,data) {
 const res=await fetch(endpoint,{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({...data,op}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(12000)});
 const body=await res.json();
 if(!res.ok)throw Error(body.error||'The approval service is unavailable.');
 return body;
}
