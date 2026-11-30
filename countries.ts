export const countries = [
{code:'IN',name:'India',currency:'INR',methods:[{code:'upi',name:'UPI (demo)',kind:'qr',currencies:['INR'],sandboxOnly:true},{code:'netbanking',name:'Net banking (demo)',kind:'bank',currencies:['INR'],sandboxOnly:true},{code:'card',name:'Cards (demo)',kind:'card',currencies:['INR'],sandboxOnly:true}]},
{code:'AE',name:'United Arab Emirates',currency:'AED',methods:[{code:'local_bank',name:'Local bank (demo)',kind:'bank',currencies:['AED'],sandboxOnly:true},{code:'card',name:'Cards (demo)',kind:'card',currencies:['AED'],sandboxOnly:true}]},
{code:'US',name:'United States',currency:'USD',methods:[{code:'ach',name:'ACH (demo)',kind:'bank',currencies:['USD'],sandboxOnly:true},{code:'card',name:'Cards (demo)',kind:'card',currencies:['USD'],sandboxOnly:true}]},
{code:'GB',name:'United Kingdom',currency:'GBP',methods:[{code:'open_banking',name:'Open Banking (demo)',kind:'bank',currencies:['GBP'],sandboxOnly:true},{code:'card',name:'Cards (demo)',kind:'card',currencies:['GBP'],sandboxOnly:true}]},
{code:'BR',name:'Brazil',currency:'BRL',methods:[{code:'pix',name:'Pix (demo)',kind:'qr',currencies:['BRL'],sandboxOnly:true},{code:'card',name:'Cards (demo)',kind:'card',currencies:['BRL'],sandboxOnly:true}]},
{code:'SG',name:'Singapore',currency:'SGD',methods:[{code:'paynow',name:'PayNow (demo)',kind:'qr',currencies:['SGD'],sandboxOnly:true},{code:'card',name:'Cards (demo)',kind:'card',currencies:['SGD'],sandboxOnly:true}]}
] as const;
