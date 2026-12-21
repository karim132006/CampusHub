import test from 'node:test'
import assert from 'node:assert/strict'
import {fixture} from './setup.mjs'

test('courses additional acceptance case',async t=>{
 const {api,admin,teacher,a,b}=await fixture(t)
 await api('POST','courses/1/materials',teacher,{title:'Invalid file',filename:'notes.pdf',content:Buffer.from('not pdf').toString('base64')},400)
 assert.equal((await api('GET','courses/1/materials',a.token)).length,0)
})

