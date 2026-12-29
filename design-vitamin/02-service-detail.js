// 2025 维修目录第 4 页：高阶套餐包含前一档的作业项目。
const inspectionItems=[
 ["紧固","把横、把立、座管、坐垫、脚踏、曲柄、轮组、刹把、指拨和刹车块或来令片；全避震车型另核对各转点螺丝扭力。"],
 ["调整","碗组、刹把、指拨、刹车块或来令片及前后变速器。"],
 ["润滑","链条。"],
 ["检查","轮胎气压及折叠结构。"]
];
const standardItems=[
 inspectionItems[0],
 ["调整","碗组、刹把、指拨、花鼓、刹车块或来令片及前后变速器。"],
 ["润滑","链条、变速系统、刹车系统和座管。"],
 inspectionItems[3]
];
const fullItems=[
 ["轴承养护","清洁、润滑并调节碗组、花鼓和中轴。"],
 ["轮圈矫正","矫正轮组轮圈，不含更换辐条。"],
 ...standardItems
];
const exclusions="不含避震器保养、油压刹车重新注油、中轴紧固或更换。";
const serviceOptions=[
 {id:"inspection",title:"安全检查",legacyTitles:["安全检查","自行车安全检查"],price:69.9,summary:"检查主要部件、紧固件并润滑链条",items:inspectionItems,exclusions},
 {id:"basic",title:"标准保养套餐",legacyTitles:["基础保养","标准保养套餐"],price:199.9,summary:"在安全检查基础上，增加花鼓调节和多部位润滑",items:standardItems,exclusions},
 {id:"full",title:"全面保养套餐",legacyTitles:["全面保养","全面保养套餐"],price:299.9,summary:"包含标准保养，增加轮圈矫正和轴承养护",items:fullItems},
 {id:"deep",title:"深度保养套餐",legacyTitles:["深度保养","深度保养套餐"],price:499.9,summary:"包含全面保养，增加整车清洗和全避震车型转点养护",items:[
  ["深度清洁","清洗整车。全避震自行车另含转点清洁、润滑和调节。"],
  ...fullItems
 ]}
];
const bikePackageCardCopy={
 inspection:["安全检查","检查＋链条润滑"],
 basic:["标准保养","紧固·调试·润滑"],
 full:["全面保养","加轮组养护"],
 deep:["深度保养","加整车深度清洁"]
};
const query=new URLSearchParams(location.search);
const isBenefitContext=query.get("context")==="benefit";
const benefitId=query.get("benefit")||"inspection";
const canBookBenefit=isBenefitContext&&Object.hasOwn(serviceBenefits,benefitId)&&(query.get("state")||"available")==="available";
const categoryLabels={bike:"自行车",badminton:"羽毛球/网球",ski:"滑雪"};
const catalogCategory=query.get("category")||"bike";
const catalogName=query.get("name");
const catalogDescription=query.get("description")||"";
const catalogPrice=Number(query.get("price"));
const isCatalogService=Boolean(catalogName);
const categoryLabel=Object.hasOwn(categoryLabels,catalogCategory)?categoryLabels[catalogCategory]:"运动装备";
const catalogGroup=serviceCatalog.find(group=>group.category===catalogCategory&&(group.id===query.get("group")||group.title===catalogName));
const selectableServices=catalogGroup?catalogGroup.options.map(option=>{
 const bikeService=catalogCategory==="bike"?serviceOptions.find(service=>service.id===option.id):null;
 return {...bikeService,...option,blurb:option.blurb||option.detail,summary:bikeService?.summary||option.detail};
}):serviceOptions;
const displayServices=catalogCategory==="bike"&&selectableServices.length===4
 ? ["inspection","full","deep","basic"].map(id=>selectableServices.find(service=>service.id===id)).filter(Boolean)
 : selectableServices;
const showPackagePicker=(catalogCategory==="bike"||Boolean(catalogGroup))&&!isBenefitContext&&selectableServices.length>0;
const matchedService=serviceOptions.find(service=>service.legacyTitles.includes(catalogName)||service.id==="basic"&&catalogName==="标准保养");
const requestedOption=selectableServices.find(service=>service.id===query.get("option"));
let selectedServiceId=catalogGroup?(requestedOption||selectableServices.reduce((lowest,service)=>service.price<lowest.price?service:lowest)).id:matchedService?.id||(isCatalogService?"":"basic");
const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const priceMarkup=(price,size="large",color="default")=>`<vitamin-price price="${price}" size="${size}" color="${color}" fixed="0"></vitamin-price>`;
const activeService=()=>{
 if(catalogGroup)return selectableServices.find(service=>service.id===selectedServiceId);
 const selected=serviceOptions.find(service=>service.id===selectedServiceId);
 if(catalogCategory==="bike"&&selected&&(!isCatalogService||matchedService||selectedServiceId))return matchedService?.id===selected.id&&catalogDescription?{...selected,title:catalogName,summary:catalogDescription}:selected;
 if(!isCatalogService)return selected;
 return {
  title:catalogName,
  summary:catalogDescription||"服务范围、适用条件与门店承接情况以正式服务说明为准。",
 };
};
const checkoutUrl=(selection)=>{const offer=activeService();const checkoutParams=new URLSearchParams({category:catalogCategory,name:offer.title,description:offer.summary,city:selection?.city??selectedCity.key,store:selection?.store??selectedStore().name,storeId:selection?.storeId??selectedStoreId,bookingMode:selection?"now":"later"});if(selection?.time){checkoutParams.set("date",selection.date);checkoutParams.set("time",selection.time)}["equipment","order"].forEach(key=>{if(query.has(key))checkoutParams.set(key,query.get(key))});const checkoutPrice=offer.price??catalogPrice;if(Number.isFinite(checkoutPrice)&&checkoutPrice>0)checkoutParams.set("price",checkoutPrice.toFixed(2));return `05-order-checkout.html?${checkoutParams.toString()}`};
const $=s=>document.querySelector(s);
const itemImage=(label,small=true,ratio='')=>`<div class="placeholder ${small?'small':''} ${ratio==='4/3'?'r43':''}" aria-label="${label}">${label}</div>`;
function maintenanceGuideMarkup(){
 const reasons=[
  ["calendar-check.svg","骑行约 6–12 个月","经过一段时间骑行后，建议对常用部件进行周期检查和调整。"],
  ["attention.svg","骑行状态开始变差","变速不够顺畅、刹车手感下降，或开始出现轻微异响。"],
  ["maintain-repair.svg","长时间没有保养","长期使用或存放后，建议重新检查车辆整体状态。"]
 ];
 return `<section class="maintenance-guide" aria-label="自行车保养服务说明">
  <details class="service-disclosure"><summary>什么时候适合做保养？</summary><div class="maintenance-reasons">${reasons.map(([icon,title,text])=>`<article class="maintenance-reason"><span class="maintenance-icon"><img src="assets/figma/${icon}" alt=""></span><div class="maintenance-reason-copy"><strong>${title}</strong><p>${text}</p></div></article>`).join('')}</div></details>
  <aside class="maintenance-notice"><div class="maintenance-notice-title"><img src="assets/figma/info.svg" alt=""><span>额外项目，先确认再处理</span></div><p>如需更换配件、故障维修或超出套餐范围的保养，技师会先与你确认方案和费用。</p></aside>
 </section>`;
}
function render(s){
 const t=s.title?`<h2 class="section-title">${s.title}</h2>`:'';
 if(s.type==='intro') return `<section class="section intro">${s.title?`<h2>${s.title}</h2>`:''}<p class="subtle">${s.text}</p></section>`;
 if(s.type==='hero'){
  const service=activeService();
  const homeImages={inspection:"assets/inspection.webp",basic:"assets/basic.webp",full:"assets/full.webp",deep:"assets/deep.webp","ski-regular":"assets/ski-regular.webp","ski-season":"assets/ski-season.webp","ski-snowboard":"assets/ski-snowboard.webp","ski-skis":"assets/ski-skis.webp"};
  const homeImage=homeImages[service.id];
  const cover=homeImage||(catalogCategory==="bike"?"assets/figma/service-detail-bike-hero.png":catalogCategory==="ski"?"assets/service-ski.svg":catalogCategory==="badminton"?"assets/service-badminton.svg":null);
  const serviceTitle=catalogCategory==="bike"?bikePackageCardCopy[service.id]?.[0]||service.title:catalogGroup?.title||service.title;
  const hasCategory=catalogCategory==="badminton"?/羽毛球|网球/.test(serviceTitle):serviceTitle.includes(categoryLabel);
  const title=hasCategory?serviceTitle:`${categoryLabel}${serviceTitle}`;
  return `<section class="section hero">${cover?`<div class="service-cover ${homeImage||catalogCategory==="bike"?'':'is-illustration'}"><img src="${cover}" alt="${escapeHtml(categoryLabel)}服务场景示意"><span>服务场景示意</span></div>`:''}<div class="hero-copy"><h1>${escapeHtml(title)}</h1><p class="service-summary">${escapeHtml(service.summary)}</p><div class="service-attributes">
   <span><img src="assets/figma/maintain-repair.svg" alt="">到店服务</span>
   <span><img src="assets/figma/calendar-check.svg" alt="">可选时段</span>
   <span><img src="assets/figma/insurance.svg" alt="">先行报价</span>
  </div></div></section>`;
 }
 if(s.type==='items') return `<section class="section">${t}${s.items.map(x=>`<div class="item">${itemImage(x.image,true)}<div class="item-copy"><strong>${x.title}</strong><p>${x.detail||''}</p>${x.meta?`<p>${x.meta}</p>`:''}</div>${x.price?`<span class="item-price">${x.price}</span>`:''}<span class="chev">›</span></div>`).join('')}</section>`;
 if(s.type==='serviceSwitcher'){
  const isBike=catalogCategory==="bike";
  const single=displayServices.length===1;
  const title=single?'服务价格':isBike?'选择保养套餐':'选择服务套餐';
  const rows=displayServices.map(service=>{
   const [name,blurb]=(isBike&&bikePackageCardCopy[service.id])||[service.cardTitle??service.title,service.cardBlurb??service.blurb];
   const label=`<span class="service-option-name">${escapeHtml(name)}</span>`;
   const detail=`<span class="service-option-blurb">${escapeHtml(blurb)}</span>`;
   const price=`<span class="service-option-price">${priceMarkup(service.price,single?"extralLarge":"large")}</span>`;
   return single?`<div class="service-option"><span class="service-option-copy">${label}${detail}</span>${price}</div>`:`<button type="button" class="service-option" data-service-id="${service.id}" aria-pressed="${service.id===selectedServiceId}">${label}${detail}${price}</button>`;
  }).join('');
  return `<section class="service-switcher" aria-labelledby="service-switcher-title"><div class="service-switcher-head"><h2 id="service-switcher-title">${title}</h2></div>${single?`<div class="service-options service-options--single">${rows}</div>`:`<div class="service-options service-options--cards" role="group" aria-label="选择${escapeHtml(catalogGroup?.title||categoryLabel)}服务套餐">${rows}</div>`}</section>`;
 }
 if(s.type==='chips') return `<section class="section">${t}<div class="chip-list">${s.items.map((x,i)=>`<button class="chip ${i===(s.selected??0)?'selected':''}" aria-pressed="${i===(s.selected??0)}">${x}</button>`).join('')}</div></section>`;
 if(s.type==='form') return `<section class="section">${t}${s.fields.map(f=>`<div class="field"><label>${f.label}</label>${f.area?`<textarea placeholder="${f.placeholder}"></textarea>`:`<input placeholder="${f.placeholder}" readonly></div>`}</div>`).join('')}</section>`;
 if(s.type==='upload') return `<section class="section">${t}<div class="upload"><button aria-label="添加照片">＋</button><span>${s.text}</span></div></section>`;
 if(s.type==='location') return `<section class="section location"><span>⌖　${s.title}</span><span class="chev">切换　›</span></section>`;
 if(s.type==='stores') return `<section class="section">${t}${s.items.map((x,i)=>`<div class="store"><div class="radio ${i===(s.selected??0)?'selected':''}" role="radio" aria-checked="${i===0}" tabindex="0"></div>${itemImage(x.image,true,'4/3')}<div class="store-info"><strong>${x.name}</strong><p>${x.address}</p><div class="store-foot"><span>${x.hours}</span><span>${x.distance}</span></div></div></div>`).join('')}</section>`;
 if(s.type==='dates') return `<section class="section">${t}<div class="dates">${s.items.map((x,i)=>`<button class="date ${i===(s.selected??0)?'selected':''}" aria-pressed="${i===(s.selected??0)}"><span>${x[0]}</span><strong>${x[1]}</strong><span>${x[2]}</span></button>`).join('')}</div></section>`;
 if(s.type==='slots') return `<section class="section">${t}<div class="slots">${s.items.map((x,i)=>`<button class="slot ${typeof x==='object'&&x.status?'full ':''}${i===(s.selected??0)?'selected':''}" ${typeof x==='object'&&x.status?'disabled':''} aria-pressed="${i===(s.selected??0)}">${typeof x==='string'?x:x.label}${typeof x==='object'&&x.status?' · '+x.status:''}</button>`).join('')}</div></section>`;
 if(s.type==='status') return `<section class="section status-panel"><strong>${s.title}</strong><p>${s.text}</p></section>`;
 if(s.type==='notice') return `<section class="section"><h2 class="section-title">${s.title}</h2><p class="subtle">${s.text}</p></section>`;
 if(s.type==='total') return `<section class="section total"><span>${s.title}</span><strong>${s.amount}</strong></section>`;
 if(s.type==='timeline') return `<section class="section">${t}<div class="timeline">${s.items.map((x,i)=>`<div class="timeline-item ${i===3?'active':''}"><strong>${x[0]} <span class="subtle">· ${x[2]}</span></strong><p>${x[1]}</p></div>`).join('')}</div></section>`;
 if(s.type==='queue') return `<section class="section queue"><h2 class="section-title">${s.title}</h2><div class="number">${s.number}</div><p>${s.text}</p></section>`;
 if(s.type==='actions') return `<section class="section"><h2 class="section-title">${s.title}</h2><div class="actions">${s.items.map(x=>x.action?`<button class="text-action" data-action="${x.action}">${x.label}</button>`:`<a class="text-action" href="${x.href}" style="display:grid;place-items:center;text-decoration:none">${x.label}</a>`).join('')}</div></section>`;
 if(s.type==='messages') return `<section class="section">${t}${s.items.map((x,i)=>`<a class="message" href="10-service-order-detail.html" style="text-decoration:none;color:inherit"><div class="message-icon">${i===0?'<span class="inline-check-icon" aria-hidden="true"></span>':i===1?'•':'↗'}</div><div class="message-copy"><strong>${x.title}</strong><p>${x.text}</p><small>${x.time}</small></div><span class="chev">›</span></a>`).join('')}</section>`;
 return '';
}
const app=$('.app');
let storeTimePickerPromise;
const ensureStoreTimePicker=()=>storeTimePickerPromise ||= window.StoreTimePicker
 ? Promise.resolve(window.StoreTimePicker)
 : new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='components/store-time-picker.js?v=20261206-checkout-store-list';script.onload=()=>resolve(window.StoreTimePicker);script.onerror=reject;document.head.append(script)}).catch(error=>{storeTimePickerPromise=undefined;throw error});
function detailSection(title,rows){
 return `<section class="section arrival-notes"><h2 class="section-title">${title}</h2>
  <dl class="offer-facts">${rows.map(([label,value])=>`<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl>
 </section>`;
}
function offerDetails(service){
 const bike=catalogCategory==="bike";
 const deep=bike&&service.id==="deep";
 const items=bike&&service.items?[...service.items]:[["服务内容",service.summary]];
 if(service.exclusions)items.push(["不含项目",service.exclusions]);
 const duration=catalogCategory==="badminton"&&service.cardTitle?service.cardTitle:"门店检查装备后确认取件时间，送修需另计往返时间。";
 let products=categoryLabel;
 if(bike)products="自行车。折叠结构、全避震转点仅针对相应车型。";
 if(catalogCategory==="badminton")products=catalogGroup?.id==="tennis-stringing"?"网球拍":"羽毛球拍";
 if(catalogCategory==="ski")products={"ski-snowboard":"滑雪单板","ski-skis":"滑雪双板"}[service.id]||"滑雪板";
 const stores=deep?"限指定门店接收，建议送至区域工作室保养。":bike?"提供自行车保养的门店。电助力自行车需另选专属服务，仅部分区域维修中心合作门店承接。":"以提供该项目的门店为准，具体见下方列表。";
 let fulfillment="到店交付装备，按约定时间取回。";
 if(bike)fulfillment=deep?"到店 RW 送修：建议由门店代送区域工作室。":"到店立等可取、到店暂存送修或到店 RW 送修（送至区域工作室），具体方式请先与门店确认。";
 return detailSection("套餐详情",items)+detailSection("服务说明",[
  ["履约方式",fulfillment],
  ["服务时长",duration],["适用商品范围",products],["适用门店范围",stores]
 ]);
}
function processMarkup(){
 const steps=[
  ["选择服务","根据装备和需求选择服务项目。"],
  ["预约到店","选择门店和时间，携带装备到店。"],
  ["签到诊断","技师检查装备，与你确认服务范围、额外费用和取件时间。"],
  ["验收取回","服务完成后，核对服务项目并取回装备。"]
 ];
 const serviceId=activeService().id;
 const bikeImages=[
  ["assets/process-bike-workshop.webp","技师在工作室检查自行车",""],
  ["assets/basic.webp","技师维修自行车轮组","basic"],
  ["assets/full.webp","技师检查自行车轮组","full"],
  ["assets/deep.webp","技师在工作室调试自行车","deep"],
  ["assets/inspection.webp","技师调试自行车刹车","inspection"]
 ];
 const images=catalogCategory==="bike"?bikeImages.filter(([, , heroId])=>heroId!==serviceId)
  :catalogCategory==="ski"&&!["ski-regular","ski-season","ski-skis"].includes(serviceId)?[["assets/process-ski.webp","技师在工作室维修滑雪板"]]:[];
 return `<section class="section process-section" data-process-section><div class="section-heading"><h2 class="section-title">服务流程</h2></div>
  ${images.length?`<figure class="process-image"><div class="process-image-grid">${images.map(([src,alt])=>`<img src="${src}" alt="${alt}" loading="lazy">`).join('')}</div><figcaption>维修场景示意</figcaption></figure>`:''}
  <ol class="service-step-list">${steps.map(([name,text])=>`<li><strong>${name}</strong><p>${text}</p></li>`).join('')}</ol></section>`;
}
const mainContent=()=>{
 const benefitNote=isBenefitContext?`<p class="benefit-context-note" role="status">${canBookBenefit?"使用装备权益，无需再次支付。":"当前权益暂不可预约，请核对权益状态。"}</p>`:'';
 const packagePicker=showPackagePicker?render({type:'serviceSwitcher'}):'';
 return `${benefitNote}${render({type:'hero'})}${packagePicker}${storeSummaryMarkup()}${offerDetails(activeService())}${processMarkup()}${catalogCategory==="bike"?maintenanceGuideMarkup():''}`;
};
const main=()=>`<div class="body-scroll">${mainContent()}</div>`;
let selectedCity=storeCities[0];
const sortedStores=(city=selectedCity)=>[...city.stores].sort((a,b)=>a.distance-b.distance);
let selectedStoreId=sortedStores()[0].id;
const selectedStore=()=>selectedCity.stores.find(store=>store.id===selectedStoreId)||sortedStores()[0];
const storeAvailability=()=>bookingPreviewFixtures[selectedCity.key]?.[selectedStoreId]||[];
function storeSummaryMarkup(){
 const store=selectedStore();
 const rows=storeAvailability();
 const hasAvailable=row=>row.slots.some(time=>bookingSlotStatus(row,time)==="available");
 const firstAvailable=rows.find(hasAvailable);
 const dateCards=rows.slice(0,5).map(row=>{
  const [,month,day,weekday]=/^(\d+)月(\d+)日\s+(周.)$/.exec(row.date) || [];
  const label=month&&day?`${month}/${day}`:row.date;
  const status=row===firstAvailable?"最早可约":hasAvailable(row)?"可约":"无可约";
  return `<span class="availability-day${row===firstAvailable?" availability-day--first":""}"><span>${escapeHtml(weekday||"")}</span><strong>${escapeHtml(label)}</strong><span>${status}</span></span>`;
 }).join("");
 return `<section class="store-selection" aria-labelledby="applicable-stores">
  <header class="applicable-stores-head"><div class="applicable-stores-title"><h2 id="applicable-stores">适用门店（${selectedCity.stores.length}）</h2><span>${escapeHtml(selectedCity.name)}</span></div><button type="button" class="store-nearby-link" data-open-store-sheet aria-haspopup="dialog" aria-expanded="false">查看门店 <img src="assets/figma/chevron.svg" alt=""></button></header>
  <div class="applicable-store"><span class="applicable-store-icon"><img src="vitamin/components/icons/logo-symbol-brand.svg" alt=""></span><div class="applicable-store-copy"><strong>${escapeHtml(store.name)}</strong><p>${store.distance.toFixed(1)}km｜${escapeHtml(store.address)}</p></div></div>
  <button type="button" class="detail-availability" data-open-availability aria-label="选择门店与时间" aria-describedby="availability-preview" aria-haspopup="dialog" aria-expanded="false"><span class="availability-days" id="availability-preview">${dateCards||'该门店暂无可约时段'}</span><span class="availability-affordance" aria-hidden="true"><span>可约<br>日期</span><span class="availability-arrow"></span></span></button>
 </section>`;
}
const purchasePrice=()=>{const price=activeService().price;if(Number.isFinite(price)&&price>0&&price<1e21)return priceMarkup(price,"extralLarge","primary");if(Number.isFinite(catalogPrice)&&catalogPrice>0&&catalogPrice<1e21)return priceMarkup(catalogPrice,"extralLarge","primary");return "价格待确认"};
const footer=`<footer class="footer${isBenefitContext?' benefit-footer':''}"><div class="purchase-summary" aria-live="polite" aria-atomic="true"><small id="purchase-service">${isBenefitContext?'装备权益':escapeHtml(activeService().title)}</small><strong id="purchase-price">${isBenefitContext?(canBookBenefit?'无需支付':'暂不可用'):purchasePrice()}</strong></div><vitamin-button class="purchase-button" type="button" variant="primary" size="l" shape="squared" width-fix-mode="widthFix" data-purchase ${isBenefitContext&&!canBookBenefit?'disabled':''} label="${isBenefitContext?'去预约':'购买服务'}"></vitamin-button></footer>`;
app.className='app layout-a';
app.innerHTML=`<prototype-nav title="${escapeHtml("服务详情")}" back-href="01-service-entry.html" back-label="返回服务首页" back-mode="history"></prototype-nav>${main()}${footer}<div class="toast" role="status"></div><div class="modal-backdrop"><div class="modal"><h2>确认取消预约？</h2><p>取消预约后，已选时段将释放。服务单仍保留。</p><div class="modal-actions"><button data-close>暂不取消</button><button class="confirm" data-confirm>确认取消</button></div></div></div>`;
function continueToOrder(selection){
 if(!isBenefitContext){location.assign(new URL(checkoutUrl(selection),document.baseURI));return}
 if(canBookBenefit){
  const next=new URL(benefitBookingUrl(benefitId,{equipment:query.get("equipment"),order:query.get("order")||undefined,sourceOrder:query.get("sourceOrder")||undefined,entry:query.get("entry")||undefined}),location.href);
  if(selection){
   ["city","store","storeId"].forEach(key=>next.searchParams.set(key,selection[key]));
   if(selection.time){next.searchParams.set("date",selection.date);next.searchParams.set("time",selection.time)}
  }
  location.assign(next);
 }
}
document.addEventListener('focusin',e=>{
 const option=e.target.closest('.service-options--cards .service-option');
 if(!option)return;
 const rail=option.parentElement;
 const bounds=rail.getBoundingClientRect();
 const card=option.getBoundingClientRect();
 if(card.left<bounds.left)rail.scrollLeft+=card.left-bounds.left;
 else if(card.right>bounds.right)rail.scrollLeft+=card.right-bounds.right;
});
document.addEventListener('click',e=>{
 const serviceChoice=e.target.closest('[data-service-id]');
 if(serviceChoice){
  const body=$('.body-scroll');
  const scrollTop=body.scrollTop;
  const scrollLeft=serviceChoice.closest('.service-options--cards').scrollLeft;
  selectedServiceId=serviceChoice.dataset.serviceId;
  body.innerHTML=mainContent();
  $('#purchase-price').innerHTML=purchasePrice();
  $('#purchase-service').textContent=activeService().title;
  $(`[data-service-id="${selectedServiceId}"]`).focus({preventScroll:true});
  $('.service-options--cards').scrollTo({left:scrollLeft,behavior:'instant'});
  body.scrollTo({top:scrollTop,behavior:'instant'});
  return;
 }
 if(e.target.closest('[data-scroll-to-process]')){$('[data-process-section]')?.scrollIntoView({behavior:'smooth',block:'start'});return}
 const openStoreSheet=e.target.closest('[data-open-store-sheet],[data-open-availability]');
 if(openStoreSheet){
  const showBooking=openStoreSheet.matches('[data-open-availability]');
  const continueLabel=showBooking?(isBenefitContext?(canBookBenefit?"去预约":""):"去结算"):undefined;
  ensureStoreTimePicker().then(picker=>picker.open({root:app,mode:'preview',initialView:showBooking?'booking':'list',continueLabel,trigger:openStoreSheet,value:{city:selectedCity.key,storeId:selectedStoreId}})).then(selection=>{
   if(!selection)return;
   if(showBooking){continueToOrder(selection);return}
   selectedCity=storeCities.find(city=>city.key===selection.city);
   selectedStoreId=selection.storeId;
   const scroll=$('.body-scroll').scrollTop;
   $('.body-scroll').innerHTML=mainContent();
   $('.body-scroll').scrollTop=scroll;
   $('[data-open-store-sheet]')?.focus({preventScroll:true});
  }).catch(error=>{console.error('预约选择器加载失败',error);const t=$('.toast');t.textContent='门店时间选择暂时无法加载，请稍后重试。';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3000)});
  return;
 }
 const choice=e.target.closest('.chip,.date,.slot');if(choice&&!choice.disabled){const siblings=choice.parentElement.querySelectorAll('.chip,.date,.slot');siblings.forEach(x=>{x.classList.remove('selected');x.setAttribute('aria-pressed','false')});choice.classList.add('selected');choice.setAttribute('aria-pressed','true')}
 const radio=e.target.closest('.radio');if(radio){document.querySelectorAll('.radio').forEach(x=>{x.classList.remove('selected');x.setAttribute('aria-checked','false')});radio.classList.add('selected');radio.setAttribute('aria-checked','true')}
 if(e.target.closest('[data-action="cancel"]'))$('.modal-backdrop').classList.add('open');
 if(e.target.closest('[data-close]'))$('.modal-backdrop').classList.remove('open');
 if(e.target.closest('[data-confirm]')){$('.modal-backdrop').classList.remove('open');const t=$('.toast');t.textContent='预约已取消';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
 if(e.target.closest('[data-action="online-buy"]')){const t=$('.toast');t.textContent='商品信息暂不可用，请到店咨询。';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
 if(e.target.closest('[data-purchase]'))continueToOrder();
});
