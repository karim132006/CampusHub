import test from 'node:test'
import assert from 'node:assert/strict'
import {fixture} from './setup.mjs'

test('admin additional acceptance case',async t=>{
 const {api,admin,teacher,a,b}=await fixture(t)
 await api('DELETE','admin/courses/1',admin,undefined,409)
 assert.equal((await api('GET','courses/1',a.token)).code,'CS303')
})

