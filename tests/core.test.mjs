import test from 'node:test';import assert from 'node:assert/strict';import {validate,funnel,retention,eventCounts} from '../core.mjs';
const e=(user,event,date,segment='A')=>({user,event,date,segment});
test('ordered funnel deduplicates users and excludes skipped stages',()=>{const d=[e('a','signup','2026-01-01'),e('a','signup','2026-01-01'),e('a','activated','2026-01-02'),e('a','created_project','2026-01-03'),e('a','paid','2026-01-04'),e('b','signup','2026-01-01'),e('b','paid','2026-01-02')];assert.deepEqual(funnel(d).map(x=>x.count),[2,1,1,1])});
test('retention denominator excludes immature signup',()=>{const r=retention([e('a','signup','2026-01-01'),e('a','active','2026-01-08'),e('b','signup','2026-01-12')],'2026-01-14');assert.equal(r[0].cells[0].rate,1);assert.equal(r[1].cells[0].rate,null)});
test('unknown events and inconsistent segments rejected',()=>{assert.throws(()=>validate([e('a','unknown','2026-01-01')]));assert.throws(()=>validate([e('a','signup','2026-01-01'),e('a','active','2026-01-02','B')]))});
test('no signups avoids division by zero',()=>assert.equal(funnel([e('a','active','2026-01-01')])[1].overall,null));
test('event counts count rows',()=>assert.deepEqual(eventCounts([e('a','active','2026-01-01'),e('a','active','2026-01-01')]),[['active',2]]));
