import test from 'node:test';
import assert from 'node:assert/strict';
import {trafficSource} from '../src/lib/analytics-policy.ts';
test('only known campaign source and medium labels are retained',()=>{
 assert.deepEqual(trafficSource('', '?utm_source=newsletter&utm_medium=email&utm_campaign=Private%20Client%20Name&email=private@example.com','moxinadvisory.com'),{source:'newsletter',medium:'email'});
 assert.equal(trafficSource('', '?utm_source=private@example.com&utm_medium=email','moxinadvisory.com'),null);
 assert.equal(trafficSource('', '?utm_source=google&utm_medium=private-client','moxinadvisory.com'),null);
});
test('referral URLs are reduced to fixed categories without paths or search terms',()=>{
 assert.deepEqual(trafficSource('https://www.google.co.uk/search?q=private+tax+details','','moxinadvisory.com'),{source:'google',medium:'organic'});
 assert.deepEqual(trafficSource('https://private-client.example.com/private-bank-records?balance=50000','','moxinadvisory.com'),{source:'other_referral',medium:'referral'});
 assert.equal(trafficSource('https://www.moxinadvisory.com/contact/?email=private@example.com','','moxinadvisory.com'),null);
 assert.deepEqual(trafficSource('https://www.linkedin.com/feed/','','moxinadvisory.com'),{source:'linkedin',medium:'social'});
});
test('source matching checks domain boundaries and handles malformed referrers',()=>{
 assert.deepEqual(trafficSource('https://facebook.com.evil.example/path','','moxinadvisory.com'),{source:'other_referral',medium:'referral'});
 assert.equal(trafficSource('not a URL','','moxinadvisory.com'),null);
 assert.equal(trafficSource('','','moxinadvisory.com'),null);
});
