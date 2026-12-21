import test from 'node:test'
import assert from 'node:assert/strict'
import {fixture} from './setup.mjs'

test('timetable additional acceptance case',async t=>{
 const {api,admin,a,b,login,pass}=await fixture(t)

 // رفض موعد ينتهي قبل بدايته: يبقى الجدول كما هو
 await api('POST','admin/slots',admin,{course:1,day:2,start:'11:00',finish:'09:00',room:'L'},400)
 assert.equal((await api('GET','timetable',a.token)).length,2)

 // عزل الجدول بعد تبديل الجلسة: طالب مسجّل في مقرر إضافي يرى حصة لا يراها الآخر
 const course=await api('POST','admin/courses',admin,{code:'ZZ9',title:'مقرر اختياري',teacher:2})
 const slot=await api('POST','admin/slots',admin,{course:course.id,day:4,start:'14:00',finish:'15:00',room:'D'})
 await api('POST','admin/enrollments',admin,{course:course.id,student:a.user.id})
 const alpha=await login('alpha',pass),beta=await login('beta',pass)
 assert.equal((await api('GET','timetable',alpha.token)).length,3)
 assert.equal((await api('GET','timetable',beta.token)).length,2)
 await api('DELETE','admin/slots/'+slot.id,admin)

 // تفاصيل الفعالية: تحقق من المعرّف قبل البحث، ثم إيجاد مباشر بدل مسح كل الفعاليات
 // مع عدم وجود فعاليات كان المسح القديم يعيد 404 لمعرّف غير صالح بدل 400
 await api('GET','events/not-a-number',a.token,null,400)
 const e={title:'Show',body:'Bring work',place:'A',starts:'2027-10-20T09:30'}
 const {id}=await api('POST','events',admin,e)
 const p='events/'+id
 await api('GET','events/not-a-number',a.token,null,400)
 await api('GET','events/999999',a.token,null,404)
 assert.equal((await api('GET',p,a.token)).title,'Show')

 // تغيير قرار الحضور لا يكرر السجلات: مفتاح (event,student) واحد وUPDATE بدل INSERT جديد
 await api('POST',p+'/rsvp',a.token,{going:true})
 await api('POST',p+'/rsvp',a.token,{going:true})
 assert.equal((await api('GET',p,a.token)).going,1)
 assert.equal((await api('GET',p,b.token)).going,null)
 assert.equal((await api('GET',p,b.token)).attendees,1)
 await api('POST',p+'/rsvp',a.token,{going:false})
 assert.equal((await api('GET',p,b.token)).attendees,0)
 await api('POST',p+'/rsvp',b.token,{going:true})
 assert.equal((await api('GET',p,a.token)).attendees,1)
})
