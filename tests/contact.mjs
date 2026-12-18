import {readFileSync} from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'
import assert from 'node:assert/strict'
const read = p=>readFileSync(p,'utf8')
const source = p=>stripTypeScriptTypes(read(p).replace(/^import .*$/gm,''))
const code = source('composables/useFormHandler.ts').replace('export function','function')
const run=(s,args)=>new Function(...Object.keys(args),s)(...Object.values(args))
const inquiryErrors=run(source('utils/contactValidation.ts').replace('export function','function')+';return inquiryErrors',{})
const sample={name:"Anne-Marie",email:"a@example.berlin",phone:"",subject:"Test",message:"<b>Eine neue Anfrage</b>"}
const quiet={error(){}}
for(const mode of ['ok','gtm','noConsent','brokenAnalytics','double','false200','badStatus','offline','badJSON','invalid']){
 let calls=0,resets=0
 const events=[]
 const window={dataLayer:mode==='brokenAnalytics'?Object.freeze([]):[]}
 const ui={show(type){this.type=type},setLoading(x){this.isLoading=x},setCanRetry(){}}
 const form=run(code+';return useFormHandler()',{
  document:{querySelector:()=>mode==='gtm'},useGtag:()=>({gtag(...args){
    if(mode==='brokenAnalytics') throw Error()
    events.push(args)
  }}),
  inquiryErrors,computed:f=>({value:f()}),useForm:()=>({validate:async()=>({valid:mode!=='invalid'}),defineField:()=>[{},{}]}),
  useConsent:()=>({allAccepted:{value:mode!=='noConsent'}}),
  useContactFormStore:()=>({...sample,email:mode==='invalid'?'':sample.email,resetForm(){resets++}}),useNotificationStore:()=>ui,window,
  ref:value=>({value}),defineRule(){},console:quiet,
  fetch:async()=>{calls++;if(mode==='offline')throw Error()
    return {ok:mode!=='badStatus',json:async()=>{if(mode==='badJSON')throw Error();return {success:mode!=='false200'}}}}
 })
 await Promise.all([form.sendForm(),mode==='double'?form.sendForm():null])
 const ok=['ok','gtm','noConsent','brokenAnalytics','double'].includes(mode)
 assert.equal(calls,mode==='invalid'?0:1)
 assert.equal(resets,Number(ok))
 assert.equal(ui.type,ok?'success':mode==='invalid'?undefined:'error')
 assert.deepEqual(events,['ok','double'].includes(mode)?[['event','generate_lead',{send_to:'G-MY80RDWG5N'}]]:[])
 assert.deepEqual(window.dataLayer,mode==='gtm'?[{event:'mehdi_form_success'}]:[])
 console.log('PASS',mode)
}
for(const fail of [true,false]){
 const server=run(source('server/api/contact.post.ts').replace('export default','return'),{
  inquiryErrors,defineEventHandler:f=>f,readBody:async()=>sample,generateEmailTemplate:o=>o.message,console:quiet,
  setResponseStatus:(e,n)=>e.status=n,useNodeMailer:()=>({sendMail:async(o)=>{assert.ok(o.html.includes('&lt;b&gt;'));if(fail)throw Error()}})
 })
 const event={status:200}
 assert.equal((await server(event)).success,!fail)
 assert.equal(event.status,fail?502:200)
 console.log('PASS server',event.status)
}
for(const [extra,ok] of [[{email:'',phone:'0172 1234567'},true],[{email:''},false],[{postcode:'1234'},false],[{email:'abc'},false],[{subject:'a\nb'},false],[{postcode:'13403'},true]]) {
 assert.equal(!Object.keys(inquiryErrors({...sample,...extra})).length,ok)
 console.log('PASS validation',Object.keys(extra).join(','))
}
const redirect = run(source('server/middleware/legacy-redirects.ts').replace('export default','return'),{
  defineEventHandler:f=>f,getRequestURL:e=>new URL(e.url,'https://mehdi-co.com'),sendRedirect:(_,url,status)=>[url,status]
})
for(const slug of ['laminatverlegung','fassadenarbeiten','moebelmontage','reparatur','malerarbeiten','wohnungsaufloesung','sanitaerdienste','fliessenarbeiten','services/laminatverlegung']){
 const dest='/service/'+slug.replace('services/','').replace('fliessen','fliesen')
 assert.deepEqual(redirect({method:'GET',url:'/'+slug+'?src=test'}),[dest+'?src=test',301])
 assert.equal(redirect({method:'GET',url:dest}),undefined)
 console.log('PASS redirect',slug)
}
