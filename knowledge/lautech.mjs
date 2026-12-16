// Legacy LAUTECH links now use the free student library.
const p=new URLSearchParams(location.search),out=new URLSearchParams({institution:'lautech'});if(p.has('programme'))out.set('programme',p.get('programme'));location.replace('students.html?'+out);
