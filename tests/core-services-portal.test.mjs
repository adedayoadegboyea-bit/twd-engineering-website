import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,statSync} from 'node:fs';
import {resolve} from 'node:path';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const links=h=>[...h.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)].map(m=>m[1]);
test('home foregrounds construction and property, with one directory destination',()=>{
 const h=read('index.html');
 const body=h.split('<body')[1];
 assert.match(h,/<title>Construction Company &amp; Property Sales/);
 for(const id of ['services','property-services','projects','contact']) assert.match(body,new RegExp('id="'+id+'"'));
 assert(links(body).includes('services-portal.html'));
 const allowed=new Set(['#main','./','#services','#property-services','projects.html','about.html','#contact','services-portal.html','projects.html#project-records','about.html#company-team','projects.html#latest-gallery','#projects','royal-garden-estate.html','oore-ofe-jagun.html','first-dammy-school-lagos.html','privacy-policy.html','renovation.html','service-building-construction.html','service-civil-works.html','service-property-sales.html','marketplace.html?category=property#listings','marketplace.html?intent=property#sell']);
 for(const url of links(body))if(!/^(https:|mailto:|tel:)/.test(url))assert(allowed.has(url),'Unexpected homepage service link: '+url);
 assert(!/id="(?:lautech-study|professional-academy|engineering-testing|construction-knowledge)"/.test(body));
 const meta=JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
 assert(meta['@graph'].some(x=>x.serviceType==='Building Construction, Civil Works and Property Sales'));
});
test('portal lists each existing destination and sitemap is registered',()=>{
 const html=read('services-portal.html');
 assert.match(html,/Other services portal/);
 for(const url of ['services.html','engineering-testing.html','ndt-analysis.html','knowledge/students.html','professional-academy.html','design-studio.html','quotation.html','payments.html','invoice.html','client-portal.html','marketplace.html','careers.html','account.html','jobs.html','management.html','finance.html','app-download.html'])assert(links(html).includes(url),'Missing portal tool: '+url);
 for(const href of links(html)){const p=href.split('#')[0];if(!p||p==='/')continue;const dest=resolve(p.startsWith('/')?p.slice(1):p);assert(existsSync(dest),'Broken portal link: '+href);if(statSync(dest).isDirectory())assert(existsSync(resolve(dest,'index.html')),'Directory has no index: '+href);}
 assert.match(read('sitemap.xml'),/https:\/\/twdengineeringconsult\.com\/services-portal\.html/);
 assert.match(read('robots.txt'),/Sitemap: https:\/\/twdengineeringconsult\.com\/sitemap\.xml/);
 assert(JSON.parse(read('site-search-index.json')).some(x=>x.url==='/services-portal.html'));
});

test('renovation remains a core construction service with every supplied gallery image',()=>{
 const h=read('renovation.html');
 assert(links(read('index.html')).includes('renovation.html'),'Missing homepage renovation link');
 assert(links(read('services.html')).includes('renovation.html'),'Missing services catalogue link');
 assert.match(h,/Kitchen &amp; restroom renovation/);
 assert.match(h,/id="kitchen-gallery"/);
 assert.match(h,/id="restroom"/);
 for(const file of ['kitchen-white-cabinets.jpg','kitchen-installation.jpg','kitchen-marble-finish.jpg','kitchen-taupe-cabinets.jpg']){
  const path='assets/renovation/'+file;
  assert(existsSync(resolve(path)),'Missing renovation gallery photo: '+path);
  assert(statSync(resolve(path)).size>0,'Empty gallery photo: '+path);
  assert(h.includes('src="'+path+'"'),'Missing gallery image reference: '+path);
 }
 assert.match(read('sitemap.xml'),/https:\/\/twdengineeringconsult\.com\/renovation\.html/);
 assert(JSON.parse(read('site-search-index.json')).some(x=>x.url==='/renovation.html'));
});


test('dedicated service pages are crawlable, linked and enquiry-ready',()=>{
 const sitemap=read('sitemap.xml'); const search=JSON.parse(read('site-search-index.json')); const catalog=read('services.html'); const home=read('index.html'); const portal=read('services-portal.html');
 const pages=["service-building-construction.html","service-civil-works.html","service-property-sales.html","service-engineering-consultancy.html","service-borehole-drilling.html","service-solar-inverter.html","service-building-services.html"];
 for(const path of pages){const h=read(path);const url='https://twdengineeringconsult.com/'+path;assert(h.includes('rel="canonical" href="'+url+'"'));assert(h.includes('name="robots" content="index, follow'));assert.match(h,/<h1>[^<]+<\/h1>/);assert(h.includes('https://wa.me/2348035774420?text='));assert(h.includes('tel:+2348035774420'));assert(sitemap.includes('<loc>'+url+'</loc>'));assert(search.some(x=>x.url==='/'+path));assert([catalog,home,portal].some(x=>links(x).includes(path)),'Orphan '+path);const data=JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);assert(data['@graph'].some(x=>x['@type']==='Service'&&x.url===url));for(const href of links(h)){if(!href.startsWith('/')||href==='/')continue;const dest=resolve(href.slice(1).split(/[?#]/)[0]);assert(existsSync(dest),'Missing link '+href);}}
});

test('property actions open the appropriate marketplace pathways',()=>{
 const home=read('index.html'),property=read('service-property-sales.html'),market=read('marketplace.html'),js=read('marketplace.js'),account=read('marketplace-account.html');
 const buy='marketplace.html?category=property#listings', sell='marketplace.html?intent=property#sell';
 for(const [label,href] of [['I want to buy a property',buy],['I want to sell a property',sell],['Find a property',buy],['Market my property',sell],['Source a property',buy]]) assert(home.includes('href="'+href+'">'+label),'Missing marketplace destination for '+label);
 assert(property.includes('href="/'+buy+'"')); assert(property.includes('href="/'+sell+'"'));
 assert(market.includes('value="property">All properties'));
 assert.match(js,/matchesListingCategory\(category, item\.category\)/);
 assert(js.includes('listingCategoryFilter.value = requestedCategory'));
 assert(js.includes('window.location.href = listingAccountUrl'));
 assert(js.includes('"?next=listing"')||js.includes('marketplace-account.html?next=listing'));
 assert(account.includes('PROPERTY_LISTING=NEXT==="listing"'));
 assert(account.includes('location.href=LISTING_ACCOUNT_URL;'));
});
