import test from 'node:test';
import assert from 'node:assert/strict';
import {servicePackageDetails,expandedFeatures} from '../src/data/service-packages.ts';
test('service pages show only the monthly packages relevant to the service',()=>{
 assert.deepEqual(servicePackageDetails('bookkeeping').plans.map(p=>p.name),['MSA Essential','MSA Business','MSA Premium']);
 assert.deepEqual(servicePackageDetails('monthly-financial-health-reports-business-advisory').plans.map(p=>p.name),['MSA Business','MSA Premium']);
 assert.deepEqual(servicePackageDetails('virtual-finance-director').plans.map(p=>p.name),['MSA Premium']);
 assert.equal(servicePackageDetails('self-assessment').plans.length,0);
 assert.equal(servicePackageDetails('business-plans-financial-forecasts').plans.length,0);
});
test('one-off service packages retain their agreed fee and complete deliverables',()=>{
 const tax=servicePackageDetails('self-assessment').standalone;
 assert.equal(tax.name,'Self Assessment Return');assert.equal(tax.fee,'£99–£299');assert.equal(tax.unit,'per return');assert.equal(tax.includes.length,4);
 const plan=servicePackageDetails('business-plans-financial-forecasts').standalone;
 assert.equal(plan.fee,'£199–£399');assert.equal(plan.unit,'per project');assert.ok(plan.includes.includes('Three-year financial forecasts'));
 assert.equal(servicePackageDetails('payroll').standalone,undefined);
});
test('Premium details explicitly include inherited Business features without duplicate transaction allowances',()=>{
 const features=expandedFeatures('MSA Premium');
 assert.ok(features.includes('Monthly management accounts'));assert.ok(features.includes('Financial performance commentary'));assert.ok(features.includes('Monthly advisory meeting'));
 assert.equal(features.filter(f=>f.includes('100 monthly transactions')).length,1);
 assert.ok(!features.some(f=>f.startsWith('Everything in')));
});
