/* Class 4: multiplying and dividing with tens and hundreds */
{
kid('c4-museum','The Transport Museum','Old trains, buses and bullock carts. How many people could they carry?',[
kl('Groups of tens and hundreds',[[side(blk(30),blk(30),blk(30)),'3 × 30: three times 3 tens are 9 tens. <b>90</b>.'],[big('4 × 200 = 800'),'4 times 2 hundreds are 8 hundreds.'],[big('20 × 30 = 600'),'2 × 3 = 6, and two zeros: one from the 20, one from the 30.']],
 [G.sort('What is the answer?',['240','2400'],[['8 × 30',0],['80 × 30',1],['4 × 600',1],['6 × 40',0]],'Count the zeros.'),G.pick('A train has 9 coaches with 70 seats each. How many seats?',big('🚃🚃🚃'),['630','63','6300'],'9 × 7 = 63, and one 0.','First 9 × 7.')],
 n=>{const a=R(2,9),b=R(2,9),z=[10,100,10][n%3],y=n%3===2?10:1;return tq1(`${a*y} × ${b*z}`,a*b*y*z,[['Without the zeros','',`${a} × ${b} = [${a*b}]`,'Use the table.'],['Put the zeros back',y>1?'One from each number.':'',`${a*y} × ${b*z} = [${a*b*y*z}]`,`${String(y*z).length-1} zeros.`.replace('1 zeros','1 zero')]])},
 'Multiply without the zeros. Then put all the zeros back.','A bus has 50 seats. How many people fit into 4, 6 or 20 buses?',
 [tq1('60 × 70',4200,[['Without the zeros','','6 × 7 = [42]','Use the table.'],['Put the zeros back','One from each number.','60 × 70 = [4200]','2 zeros.']])]),
kl('Dividing tens and hundreds',[[big('240 ÷ 6'),'24 tens shared by 6: 4 tens. <b>40</b>.'],[big('1800 ÷ 3 = 600'),'18 hundreds shared by 3 are 6 hundreds.'],[big('369 ÷ 3'),'300 ÷ 3 = 100, 60 ÷ 3 = 20, 9 ÷ 3 = 3. Together <b>123</b>.']],
 [G.pick('320 ÷ 8?','',['40','4','400'],'32 tens ÷ 8 = 4 tens.','8 times what is 32?'),G.sort('What is the answer?',['50','500'],[['250 ÷ 5',0],['3500 ÷ 7',1],['400 ÷ 8',0],['1500 ÷ 3',1]],'Good.')],
 n=>{const d=R(3,9),q=R(2,9),z=[10,100][n%2];return n<5?tq1(`${d*q*z} ÷ ${d}`,q*z,[['Without the zeros','',`${d*q} ÷ ${d} = [${q}]`,`${d} times what is ${d*q}?`],['Put the zeros back','',`${d*q*z} ÷ ${d} = [${q*z}]`,`${z===10?'1 zero':'2 zeros'}.`]]):divQ(d*R(12,60),d)},
 'Share the tens or hundreds first. Then the rest.','400 g of nuts for 5 people: how much does each one get?',
 [tq1('4200 ÷ 6',700,[['Without the zeros','','42 ÷ 6 = [7]','6 times what is 42?'],['Put the zeros back','','4200 ÷ 6 = [700]','2 zeros.']]),divQ(148,4)]),
kl('× or ÷ in stories',[[big('🚌 × 8'),'“8 buses with 45 people each.” Many equal groups: 8 × 45 = <b>360</b>.'],[big('360 ÷ 40'),'“360 people, 40 fit into one boat. How many boats?” Make groups: <b>9</b>.'],[big('🤔 365 ÷ 40'),'9 boats take 360. 5 people are left. They need one more boat: <b>10</b>!']],
 [G.pick('50 people. One jeep takes 8. How many jeeps?',big('🚙'),['7','6','8'],'6 jeeps take 48. 2 people need one more.','What about the last 2 people?'),G.pick('Which story fits 6 × 25?','',['6 tickets for ₹25 each','25 people in 6 groups','₹25 and ₹6 together'],'6 equal groups of 25.','Which one has many equal groups?')],
 n=>{const a=R(4,9),b=R(12,48),r=R(1,a-1);return[()=>mulQ(b,a,`${a} coaches carry ${b} people each. How many people is that?`),()=>divQ(a*b,a,`${a*b} people travel in ${a} equal groups. How many people are in one group?`),()=>tq1(`${a*4+r} people wait. A jeep takes ${a}. How many jeeps do they need?`,5,[['Full jeeps','',`${a} × 4 = [${4*a}] people`,'4 full jeeps.'],['The rest','',`${a*4+r} − ${a*4} = [${r}] left`,'Subtract.'],['One more jeep','','4 + 1 = [5]','Nobody stays behind.']]),()=>mulQ(b*5,a,`One ticket costs ₹${b*5}. How many rupees do ${a} tickets cost?`)][n%4]()},
 'Many equal groups: ×. Making groups: ÷. Look what the rest means.','Your class goes on a trip. How many autos or buses do you need?',
 [mulQ(64,7,'7 boats carry 64 people each. How many people is that?')])]);
}
