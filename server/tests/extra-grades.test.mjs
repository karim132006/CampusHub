import test from 'node:test'
import assert from 'node:assert/strict'
import {fixture} from './setup.mjs'

test('grades additional acceptance case',async t=>{
 const {api,admin,teacher,a,b}=await fixture(t)
 await api('POST','grades',teacher,{course:1,student:a.user.id,title:'Zero',score:0,total:20})
 assert.equal((await api('GET','grades/me',a.token))[0].score,0)
 assert.equal((await api('GET','grades/me',b.token)).length,0)
})

