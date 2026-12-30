/* Class 2: money up to 100 rupees */
{
const fairs=[['🎈','balloon'],['🍦','ice cream'],['🎡','ride on the big wheel'],['🧸','teddy bear'],['🎩','hat']];
const mk=()=>{let l;do l=upto(R(2,4),()=>pick([50,20,20,10,10,5,2,1])).sort((a,b)=>b-a);while(l.reduce((a,b)=>a+b)>100);return l};
kid('c2-fair','Fun at the Fair','Balloons, ice cream and the big wheel! What can we pay for?',[
kl('Money up to 100 rupees',[[money([10,20,50,100]),'10, 20, 50 and 100 rupees.'],[side(money([50,50]),big('= ₹100')),'Two 50 rupee notes make 100 rupees.'],[side(money([50,20,5]),big('₹75')),'Start with the biggest: 50, then 70, then 75.']],
 [G.pick('Which one is 50 rupees?','',[money([50]),money([20]),money([100])],'50 rupees.','Read the number.'),G.order('Tap from the smallest value to the biggest.',[money([5]),money([20]),money([50]),money([100])],'5, 20, 50, 100.'),G.pick('How much is it?',money([20,20,10]),['₹50','₹40','₹30'],'20, 40, 50.','Count on: 20, then 20 more, then 10 more.')],
 n=>{const l=mk(),t=l.reduce((a,b)=>a+b);return nq('How many rupees are there?',money(l),t,`Start with the biggest and add on: ${addUp(l)}.`,1,110,n%2?5:1)},
 'Start with the biggest note and add on.','Take some coins and notes. Count them together, from the biggest to the smallest.'),
kl('Paying at the fair',[[side(big('🎈 ₹15'),money([10,5])),'A balloon costs 15 rupees: 10 and 5.'],[side(big('🍦 ₹35'),money([20,10,5])),'Ice cream costs 35 rupees: 20 and 10 and 5.'],[side(big('🍦 ₹35'),money([10,10,10,5])),'10 and 10 and 10 and 5 is also right.']],
 [G.build('The ride costs 40 rupees.',MU([5,10,20,50]),40,'You paid 40 rupees.',{pre:'₹'}),G.build('The bear costs 85 rupees.',MU([5,10,20,50]),85,'You paid 85 rupees.',{pre:'₹'}),G.build('Pay 70 rupees with only two notes.',MU([10,20,50]),70,'50 and 20.',{pre:'₹',most:2})],
 n=>{const[e,w]=pick(fairs),l=mk(),t=l.reduce((a,b)=>a+b),o=[l,[...l,10],l.length>2?l.slice(1):[...l,5,5]];return n%2?kq(`The ${w} costs ₹${t}. Which one is the right money?`,big(e),o.map(money),`${l.join(' + ')} = ${t}`,l.map(x=>'₹'+x).join(' + ')):(([p,q])=>nq(`A ${fairs[0][1]} costs ₹${p} and an ice cream costs ₹${q}. How many rupees do both cost?`,big('🎈 🍦'),p+q,`${p} + ${q} = ${p+q}`,1,100,5))([R(2,6)*5,R(3,8)*5])},
 'There are many ways to pay the same amount.','Before you go to the market, let your child put together the right money for one thing.'),
kl('How much comes back?',[[side(big('🎩 ₹30'),money([50])),'The hat costs 30 rupees. You pay with a 50 rupee note.'],[big('30, 40, 50'),'Count on from 30 to 50: that is <b>20 rupees</b>. You get 20 rupees back.'],[big('50 − 30 = 20'),'You can also take away.']],
 [G.pick('A ball costs ₹15. You pay ₹20. How much comes back?',money([20]),['₹5','₹10','₹15'],'15 and 5 is 20.','Count on from 15 to 20.'),G.build('A cap costs ₹60. You pay ₹100. Build the money that comes back.',MU([5,10,20,50]),40,'60 + 40 = 100.',{pre:'₹'}),G.pick('You have ₹50. The ride costs ₹20. Can you ride two times?',money([50]),['Yes, and ₹10 is left','No'],'20 + 20 = 40. 50 − 40 = 10.','How much do two rides cost?')],
 n=>{const pay=pick([20,50,100]),c=R(1,pay/5-1)*5;return nq(`It costs ₹${c}. You pay with ₹${pay}. How many rupees come back?`,money([pay]),pay-c,`Count on from ${c} to ${pay}, or take away: ${pay} − ${c} = ${pay-c}.`,0,100,5)},
 'Count on from the price to the money you gave. That is what comes back.','In a shop, let your child say how much should come back before the shopkeeper does.')]);
}
