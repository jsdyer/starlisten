import test from 'node:test'
import assert from 'node:assert/strict'
import * as m from '../web/model.mjs'

test('distance conversion preserves missing values',()=>{
 assert.equal(m.roundTrip(null),null)
 assert.equal(m.roundTrip(1.3).toFixed(1),'8.5')
 assert.equal(m.roundTrip(100),652.312)
})
test('MJD epoch and labels',()=>{
 assert.equal(m.day('40587'),'1970-01-01')
 assert.equal(m.norm('hip 999999'),'hip999999')
 assert.equal(m.degrees('-00:30:00'),-.5)
})
