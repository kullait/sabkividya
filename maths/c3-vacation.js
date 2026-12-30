/* Class 3: adding and taking away up to 200 */
{
const ab=(lo,hi,max)=>{let a,b;do{a=R(lo,hi);b=R(12,99)}while(a+b>max||(a+b)%10===0);return[a,b]},sb=()=>{let a,b;do{a=R(60,199);b=R(13,98)}while(b>=a);return[a,b]};
kid('c3-vacation','Vacation with My Nani Maa','In the holidays we visit Nani. We pick mangoes, make laddoos and count a lot!',[
kl('Adding up to 200',[[side(cap(blk(47),'47'),cap(blk(36),'36')),'47 laddoos and 36 laddoos.'],[hops(47,[30,3,3]),'You can jump: first 30, then 3 to reach 80, then 3 more. That is <b>83</b>.'],[paper(47,36,'+','83'),'Or write one below the other. Ones: 7 + 6 = 13. Write 3, carry 1. Tens: 4 + 3 + 1 = 8.']],
 [G.pick('58 + 24. Which jump goes to 60 first?','',['58 + 2 + 22','58 + 4 + 20'],'58 and 2 is 60. Then 22 more is 82.','What is missing from 58 to 60?'),G.build('Build 75 + 50.',[[100,blk(100),'hundred'],[10,blk(10),'ten'],[1,blk(1),'one']],125,'7 tens and 5 tens are 12 tens. That is 125.',{most:8}),G.sort('Will it be more than 100?',['More than 100','Less than 100'],[['60 + 55',0],['42 + 31',1],['98 + 10',0],['50 + 45',1]],'Look at the tens first.')],
 n=>addQ(...ab(n<3?15:38,n<3?70:150,199)),'Ones first. 10 or more ones? Carry one ten.','Add the prices of two things from a shop bill. First guess, then work it out on paper.',
 [addQ(68,57),addQ(125,48)]),
kl('Taking away up to 200',[[hops(83,[-20,-3,-4]),'83 − 27. Jump back 20, then 3 to reach 60, then 4. You land on <b>56</b>.'],[paper(83,27,'−','56'),'On paper: 3 is less than 7. Open one ten: 13 − 7 = 6. Then 7 − 2 = 5.'],[big('56 + 27 = 83'),'Check: put it back. It fits!']],
 [G.pick('100 − 35. Which one is the same?','',['99 − 34','99 − 35','100 − 30'],'Both numbers are one smaller, so the gap is the same: 65.','Make both numbers one smaller.'),G.sort('Do you need to open a ten?',['Yes','No'],[['64 − 28',0],['75 − 32',1],['90 − 7',0],['58 − 26',1]],'Look at the ones.'),G.build('Build 120 − 40.',[[100,blk(100),'hundred'],[10,blk(10),'ten']],80,'12 tens − 4 tens = 8 tens.',{most:8})],
 n=>subQ(...sb()),'Not enough ones? Open one ten. Not enough tens? Open one hundred.','Nani had 150 mangoes and gave away 65. Work it out in two ways: by jumping and on paper.',
 [subQ(94,38),subQ(143,67)]),
kl('Which sum fits the story?',[[big('➕'),'“Nani made 45 laddoos in the morning and 38 in the evening. How many in all?” They come <b>together</b>: add.'],[big('➖'),'“There were 83 laddoos. We ate 29.” Some are <b>gone</b>: take away.'],[big('➖'),'“Ravi picked 60 mangoes, Asha 45. How many <b>more</b> did Ravi pick?” Find the difference: take away.']],
 [G.sort('Add or take away?',['Add','Take away'],[['How many in all?',0],['How many are left?',1],['How many more?',1],['Nani buys 20 more.',0]],'Now the next part is easy.'),G.pick('A bus had 42 people. 15 got off and 8 got on. Which sum fits?',big('🚌'),['42 − 15 + 8','42 + 15 + 8','42 − 15 − 8'],'Off: take away. On: add. 42 − 15 + 8 = 35.','What happens first?')],
 n=>{const s=pick(NMS),[a,b]=ab(20,90,190),[c,d]=sb();return[()=>addQ(a,b,`${s} reads ${a} pages in the first week and ${b} in the second. How many pages is that?`),()=>subQ(c,d,`The shop had ${c} kites. ${d} are sold. How many are left?`),()=>subQ(c,d,`${s} has ${c} stamps. A friend has ${d}. How many more does ${s} have?`),()=>addQ(a,b,`${a} children go by bus and ${b} by train. How many children go?`)][n%4]()},
 'Read twice. Together: add. Gone, or how many more: take away.','Tell a story from your day with two numbers. The other person says the sum.',
 [subQ(120,85,'Nani made 120 laddoos. 85 are eaten. How many are left?')])]);
}
