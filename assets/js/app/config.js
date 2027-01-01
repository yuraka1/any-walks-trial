// Which database this copy asks and where it stands. The live app and the test page are the same code; only the block below differs. What a person
// may use is decided by the switches in that database (docs/FEATURE_FLAGS.md), so no code asks which copy it is;
// scripts/build_trial.mjs writes the other one. Nothing here is secret: the key is the public one.
const LW_CONFIG={"url":"https://irxwvjjonyzqsvgiycdm.supabase.co","key":"sb_publishable_NhNQVcfDLJvFzGFo70WwbA_AM9ZrjiL","page":"https://yuraka1.github.io/any-walks-trial/","site":"","count":{"way":"supabase","site":"https://yuraka1.github.io/any-walks/"},"guests":true,"mark":"Test app","store":"trial:"};
if(LW_CONFIG.store){
 // The live app and the trial have the same address up to the folder, and a browser keeps one store for both.
 const own=(store,name)=>store===localStorage&&/^(lw|sb)-/.test(name)?LW_CONFIG.store+name:name,{getItem,setItem,removeItem}=Storage.prototype;
 Storage.prototype.getItem=function(name){return getItem.call(this,own(this,String(name)))};
 Storage.prototype.setItem=function(name,value){return setItem.call(this,own(this,String(name)),value)};
 Storage.prototype.removeItem=function(name){return removeItem.call(this,own(this,String(name)))};
}
