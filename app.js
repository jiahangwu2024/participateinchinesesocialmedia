// ══ COMPARE THE THREE VIDEOS (unit project) ══
var CMP=[
 {tag:'一定有的阶段 Required stages',cn:'哪些阶段三个视频都有？',en:'Which stages do all three videos have?',
  opts:[['挑战设定，和至少一轮「挑战过程 → 结果」','The Challenge set-up and at least one Challenge process → Result round',1],['打招呼和准备','Greeting and Preparation'],['预告和结尾','Preview and Closing'],['动机和打招呼','Motivation and Greeting']],
  fb:['对。一条挑战视频一定要说清：挑战什么、怎么试、结果怎样。其他阶段都可以有，也可以没有。','Right. Every challenge video must show what the challenge is, how it is tried, and how it turns out. The other stages are optional.']},
 {tag:'可以选的阶段 Optional stages',cn:'「准备」阶段（染发、画眉、戴美瞳）只在哪个视频里有？',en:'The Preparation stage (dyeing hair, eyebrows, contacts) appears in which video?',
  opts:[['只有铁蛋','Only Tiedan’s',1],['三个都有','All three'],['只有超市','Only the supermarket video']],
  fb:['对。准备是为挑战做的事，本身不被测试。嗦粉和超市一开始就进入挑战。','Right. Preparation gets ready for the test but is not tested itself. The noodle and supermarket videos go straight into the challenge.']},
 {tag:'可以选的阶段 Optional stages',cn:'哪个视频一开头先放最精彩的片段，当作「预告」？',en:'Which video opens with its most dramatic moments as a Preview?',
  opts:[['超市','The supermarket video',1],['铁蛋','Tiedan’s'],['嗦粉','The noodle video']],
  fb:['对。预告是吸引人看下去的钩子，可以用，也可以不用。','Right. A preview is a hook to keep people watching. You can use one or not.']},
 {tag:'重复 Rounds',cn:'三个视频的「挑战过程 → 结果」各重复了几轮？',en:'How many Challenge process → Result rounds does each video have?',
  opts:[['铁蛋两轮（孩子、丈母娘）；嗦粉每天一轮，七天；超市一轮购物，再每样食物一轮','Tiedan: two (children, mother-in-law); noodles: one a day for seven days; supermarket: one for shopping, then one per item',1],['三个都只有一轮','One round each'],['三个都是七轮','Seven rounds each']],
  fb:['对。轮数由挑战决定：测试几个人、几天，还是几样东西。','Right. The challenge decides the rounds: how many people, days, or items are tested.']},
 {tag:'两个方向 Two directions',cn:'哪个视频是「带来自己的文化」，而不是「走向中国文化」？',en:'Which video brings the creator’s own culture to Chinese viewers, rather than moving toward Chinese culture?',
  opts:[['超市：介绍德国食物','The supermarket video: introducing German food',1],['铁蛋：想变得像中国人','Tiedan: trying to look Chinese'],['嗦粉：适应广西米粉','Noodles: getting used to Guangxi noodles']],
  fb:['对。铁蛋和嗦粉往中国文化走，看外国人能不能适应；超市把自己的文化带给中国观众，他是向导。','Right. Tiedan and the noodle video move toward Chinese culture; the supermarket video brings his own culture to Chinese viewers, with him as the guide.']},
 {tag:'跟谁说话 Whom they talk to',cn:'哪个视频几乎所有话都对观众说，而且画面常常只有食物、没有人？',en:'In which video does the creator talk to viewers almost all the time, with the camera often showing only the food?',
  opts:[['超市','The supermarket video',1],['铁蛋','Tiedan’s'],['三个都一样','All three are the same']],
  fb:['对。铁蛋的视频里很多是一家人互相说话，观众在旁边看；越是介绍东西，越多对观众说。','Right. In Tiedan’s video the family often talk to each other while viewers watch; the more a video introduces things, the more it talks to viewers.']},
 {type:'think',tag:'想一想 Think',cn:'如果你拍一个挑战视频，哪些阶段一定要有？哪些可以按你的挑战来选？你想往哪个方向？',en:'If you film a challenge video, which stages must it have, and which can you choose to fit your challenge? Which direction do you want to take?'}];
function cmpPicks(){return S.cmpPick||(S.cmpPick={});}
function cmpLeft(){var p=cmpPicks();return CMP.filter(function(q,i){return q.type!=='think'&&p[i]==null;}).length;}
function cmpDone(){return cmpLeft()===0;}
function goCmp(){document.getElementById('lvbadge').textContent='发帖 Post';cmpRender();show('s-cmp');}
function cmpRender(){qRender('cmp-list',CMP,cmpPicks(),S.cmpNote||{},'cmpPick','cmpNoteSet','cmpq-','<button type="button" class="pbtn" style="margin-top:6px" onclick="cmpNext()">下一步：认识视频笔记 <span>Next: anatomy of a note</span> →</button>');
  var l=cmpLeft();document.getElementById('cmp-left').textContent=l?('还有 '+l+' 题没选 · '+l+' left'):'';}
function cmpPick(i,j){var p=cmpPicks();if(p[i]!=null)return;p[i]=j;S.cmpPick=p;save();var ok=!!CMP[i].opts[j][2];try{playJudge(ok);}catch(e){}
  cmpRender();var q=document.getElementById('cmpq-'+i);if(q&&q.scrollIntoView)q.scrollIntoView({block:'nearest',behavior:'smooth'});}
function cmpNoteSet(i,v){S.cmpNote=S.cmpNote||{};S.cmpNote[i]=v;save();}
function cmpNext(){var n=cmpLeft();if(n>0){guideSay('think','还有 '+n+' 题没选，先做完再继续。','There are still '+n+' to choose. Finish them first.',5000);return;}tJump('postintro');}
// generic question list renderer (used by the compare task)
function qRender(elId,items,p,notes,pickFn,noteFn,idp,tail){
  document.getElementById(elId).innerHTML=items.map(function(q,i){
    var h='<div class="card cc-q" id="'+idp+i+'"><span class="cc-tag'+(q.type==='think'?' think':'')+'">'+esc(q.tag)+'</span><div class="cc-cn">'+esc(q.cn)+'<span class="en-x">'+esc(q.en)+'</span></div>';
    if(q.type==='think')return h+'<div class="cc-hint">没有标准答案，课上一起讨论。可以先写下你的想法。<span class="en-x">There is no single answer; we will discuss it in class.</span></div><textarea class="pl-in" rows="3" placeholder="我的想法…… My thoughts…" oninput="'+noteFn+'('+i+',this.value)">'+esc(notes[i]||'')+'</textarea></div>';
    var pk=p[i];h+='<div class="cc-opts">'+q.opts.map(function(o,j){var c='';if(pk!=null){if(o[2])c=' ok';else if(j===pk)c=' no';}return '<button type="button" class="cc-opt'+c+'"'+(pk!=null?' disabled':'')+' onclick="'+pickFn+'('+i+','+j+')">'+esc(o[0])+'<span class="en-x">'+esc(o[1])+'</span></button>';}).join('')+'</div>';
    if(pk!=null){var ok=!!q.opts[pk][2];h+='<div class="cc-fb">'+(ok?'':'正确答案已标出。 ')+esc(q.fb[0])+'<span class="en-x">'+(ok?'':'The right answer is marked. ')+esc(q.fb[1])+'</span></div>';}
    return h+'</div>';}).join('')+tail;}
// Unit project copy refers to Lessons 1–3; unlock tracking remains unchanged.
function vidFin(n){if(n===COURSE)return !!S.l1Done;var c=S.cv&&S.cv[n];return !!(c&&c.l1Done);}
function unitCount(){var k=0;[1,2,3].forEach(function(n){if((n===1||COURSES[n])&&vidFin(n))k++;});return k;}
function unitReady(){return unitCount()>=3;}
function likesNext(){if(unitReady()){tJump('cmp');return;}backToHub();
  setTimeout(function(){guideSay('happy','这条视频学完了！学完三个精讲视频的 Lesson 1–3，就能做单元任务：发你自己的挑战视频（已完成 '+unitCount()+' / 3）。','This video is done! Finish Lessons 1–3 of all three videos to open the unit project: post your own challenge video ('+unitCount()+' / 3 done).',9000);},600);}
// ══ CREATOR'S CHOICES (Lesson 2) — based on the pilot analysis of V01–V03 ══
// Each item: mc (one correct option, feedback) or think (open question, discussed in class).
var CHOICES={
 1:[
  {tag:'成功标准 Success criteria',cn:'铁蛋的挑战怎么算成功？',en:'How does Tiedan’s challenge count as passed?',
   opts:[['家人认不出他，把他当成中国陌生人','His family doesn’t recognise him and takes him for a Chinese stranger',1],['头发染得很黑','His hair is dyed very black'],['视频点赞很多','The video gets many likes'],['他说中文没有口音','He speaks Chinese with no accent']],
   fb:['对。挑战设定说「看看你们到底骗没骗我」：标准是他看起来像不像中国人，由家人来判断。','Right. The set-up says “let’s see whether you were fooling me”: the test is whether he looks Chinese, and his family decides.']},
  {tag:'每一轮的结果 Each round’s result',cn:'他试了两轮：先见孩子，再见丈母娘。结果怎么样？',en:'He tries twice: first with his children, then with his mother-in-law. How does each round turn out?',
   opts:[['两轮都失败了','Both rounds fail',1],['孩子认不出，丈母娘认出来了','The children don’t recognise him; his mother-in-law does'],['两轮都成功了','Both rounds succeed']],
   fb:['对。女儿马上喊「爸爸！」；丈母娘一看就笑，儿子说「这脸型就是太白了」。最后花字「伪装失败」。挑战过程和结果是成对出现的，重复了两次。','Right. His daughter calls “Daddy!” at once; his mother-in-law bursts out laughing, and his son says “the face is just too white”. Then the caption “伪装失败”. Process and Result come in pairs, twice.']},
  {tag:'他在跟谁说话？ Whom is he talking to?',cn:'准备阶段，他和老婆聊钱，然后说：「你看……文化上也是……妻管严呐！」这句话他是对谁说的？',en:'During the preparation he jokes with his wife about money, then says: “Look… culturally, too… henpecked!” Whom is this line for?',
   hint:['试试：回到视频这一段，先只听声音，再只看画面。他的眼睛什么时候转向镜头？','Try it: go back to this part of the video. Listen with sound only, then watch with the picture only. When do his eyes turn to the camera?'],
   opts:[['对老婆说','To his wife'],['对观众说','To the viewers',1],['对自己说','To himself']],
   fb:['对。他眼睛转向镜头、停顿，把笑话讲给观众听，老婆还在旁边。说的话和视线一起，把观众拉进来。','Right. He turns to the camera and pauses, telling the joke to the viewers while his wife is still beside him. Words and gaze together draw viewers in.']},
  {tag:'观众的位置 The viewer’s role',cn:'在「结果」阶段，家人互相说话，几乎不看镜头。这时观众是什么角色？',en:'In the Result stage, the family talk to each other and almost never look at the camera. What role do viewers have here?',
   opts:[['被问问题的人','People being asked questions'],['在旁边看家人反应的人','Onlookers watching the family react',1],['给铁蛋化妆的人','People doing his makeover']],
   fb:['对。打招呼和挑战设定时，他看着镜头跟观众说话；到了结果，观众在旁边看一家人的反应。同一条视频，观众的位置会变。','Right. In the greeting and set-up he looks at the camera and talks to viewers; in the Results, viewers watch the family react. Viewers’ role changes within one video.']},
  {tag:'突出 Highlighting',cn:'他说「不看我这一头黄毛」时，用手捋自己的头发。为什么？',en:'When he says “if you don’t look at my blond hair”, he strokes his hair. Why?',
   opts:[['突出这次挑战要改变的东西：黄头发','To highlight what the challenge will change: his blond hair',1],['头发乱了','His hair is messy'],['跟老婆打招呼','To greet his wife']],
   fb:['对。动作、花字和镜头常常用来突出挑战的关键：这里是黄头发，后面镜头还放大了他的眼睛。','Right. Gestures, captions and camera work often highlight what the challenge is about: here his blond hair; later the camera zooms in on his eyes.']},
  {tag:'他的「不同」 His difference',cn:'这条视频用了铁蛋和中国观众的什么「不同」？往哪个方向？',en:'Which difference between Tiedan and Chinese viewers does this video use, and in which direction?',
   opts:[['外貌：想变得像中国人（走向中国文化）','Appearance: trying to look Chinese (toward Chinese culture)',1],['口味：试着吃中国的东西（走向中国文化）','Taste: trying Chinese food (toward Chinese culture)'],['家乡文化：把自己的文化介绍给中国观众','Home culture: introducing his own culture to Chinese viewers']],
   fb:['对。笑点就来自改不掉的不同：「这脸型就是太白了」。他的「外国」不是缺点，而是视频好看的原因。','Right. The humour comes from the difference that stays: “the face is just too white”. Being foreign is not a weakness here; it is what makes the video work.']},
  {type:'think',tag:'想一想 Think',cn:'动机里，他在市场问别人：「你今年多大了？」「有老婆吗？」「你一个月赚多少钱儿？」，用来说明自己说话像「本地大爷大妈」。这是谁的说话方式？现在的年轻人会这样问陌生人吗？',en:'In the Motivation, he asks someone at a market: “How old are you?” “Do you have a wife?” “How much do you make a month?” to show he talks like “local uncles and aunties”. Whose way of talking is this? Would young people ask strangers this today?'}
 ],
 2:[
  {tag:'成功标准 Success criteria',cn:'「一周只嗦粉」怎么算成功？',en:'How does “only slurping rice noodles for a week” count as passed?',
   opts:[['七天每天都吃米粉，而且要「嗦」','Eat rice noodles every day for seven days, and slurp them',1],['吃遍广西所有的米粉','Eat every kind of noodle in Guangxi'],['一次都不拉肚子','Never get an upset stomach'],['每碗都打 10 分','Give every bowl 10 points']],
   fb:['对。标准有两个：每天都吃，而且要「嗦」。所以他会问「这个东西算嗦吗？」','Right. Two criteria: eat them every day, and slurp them. That’s why he asks “Does this count as slurping?”']},
  {tag:'每一轮 Each round',cn:'挑战过程和结果怎么重复？',en:'How do the Challenge process and Result repeat?',
   opts:[['每天一轮，一共七天','One round a day, seven days',1],['只试了一次','He tries only once'],['每家店试两次','Twice at every shop']],
   fb:['对。角上的「DAY n」标出每一轮；每天都有过程（吃）和结果（评价、打分）。','Right. “DAY n” in the corner marks each round; every day has a process (eating) and a result (evaluation and a score).']},
  {tag:'他在跟谁说话？ Whom is he talking to?',cn:'他问「这个是柳州螺蛳粉对吧？」，是在问谁？他是什么角色？',en:'When he asks “This is Liuzhou luosifen, right?”, whom is he asking, and what role does he take?',
   opts:[['问本地人；他是学习者，本地人是专家','Locals; he is a learner and they are the experts',1],['问观众；他是专家','Viewers; he is the expert'],['问自己；没有别人在','Himself; no one else is there']],
   fb:['对。他把大部分问题问给店员、老婆和表哥，让本地人当专家。','Right. He asks most questions to vendors, his wife and his cousin, treating locals as the experts.']},
  {tag:'突出 Highlighting',cn:'黄色字幕突出了「嗦粉」「老友粉」「酸笋最可怕的」。为什么突出这些？',en:'Yellow subtitles highlight “嗦粉”, “老友粉” and “酸笋最可怕的”. Why these?',
   opts:[['挑战关键词、地方菜名和评价','The challenge keyword, local dish names and evaluations',1],['它们都是难写的字','They are hard characters'],['随便选的','Chosen at random']],
   fb:['对。突出的词告诉观众：这次挑战考什么、吃的是什么、他觉得怎么样。你拍视频时也可以想：哪个词要突出？','Right. Highlighted words tell viewers what is tested, what he eats, and how he feels about it. When you film, ask: which word should I highlight?']},
  {tag:'他的「不同」 His difference',cn:'这条视频用了他和中国观众的什么「不同」？',en:'Which difference does this video use?',
   opts:[['口味：外国人受不受得了酸、辣、臭的米粉（走向中国文化）','Taste: can a foreigner handle sour, spicy, smelly noodles? (toward Chinese culture)',1],['外貌：想变得像中国人','Appearance: trying to look Chinese'],['家乡文化：介绍自己国家的食物','Home culture: introducing his own country’s food']],
   fb:['对。标题问「外国人受得了吗？」他说「可怕」「太酸」，这些负面评价不是不礼貌，而是视频好笑的地方。','Right. The title asks “Can a foreigner handle it?” Saying “terrible” or “too sour” isn’t rude here; it is part of the fun.']},
  {type:'think',tag:'想一想 Think',cn:'他先说「我听说很臭的」，吃完说「一点都不臭啊」，视频打破了一个说法。你还知道哪些对中国食物或外国人的说法？你能用一个挑战去测试吗？',en:'He says “I heard it really stinks”, then “It doesn’t stink at all”: the video tests and overturns a rumour. What other claims about Chinese food or foreigners do you know? Could you test one with a challenge?'}
 ],
 3:[
  {tag:'成功标准 Success criteria',cn:'「用 100 块逛德国超市」怎么算成功？',en:'How does “shopping in a German supermarket with 100 yuan” count as passed?',
   opts:[['不超过 100 块，而且买的东西好吃','Stay within 100 yuan, and buy food that tastes good',1],['买得越多越好','Buy as much as possible'],['只买中国食物','Buy only Chinese food'],['只买最贵的东西','Buy only the most expensive things']],
   fb:['对。两个标准：钱不超，东西好吃。所以买的时候评价价格（「太贵了」），吃的时候评价味道（「巨咸」）。','Right. Two criteria: stay on budget, and the food tastes good. So he evaluates price while shopping (“too expensive”) and taste while eating (“super salty”).']},
  {tag:'每一轮 Each round',cn:'挑战过程和结果怎么重复？',en:'How do the Challenge process and Result repeat?',
   opts:[['先买东西一轮，再每样吃一次','One round of shopping, then one round per item tasted',1],['每天一轮，七天','One round a day for seven days'],['只试了一次','Only one try']],
   fb:['对。每样食物都是一轮：拿出来、介绍、尝、评价。','Right. Each item is a round: show it, introduce it, taste it, evaluate it.']},
  {tag:'他在跟谁说话？ Whom is he talking to?',cn:'介绍食物时，他几乎所有话都是对谁说的？画面常常拍什么？',en:'When he introduces the food, whom are almost all his lines for, and what does the camera often show?',
   opts:[['对观众说；画面常常只拍食物','The viewers; the camera often shows only the food',1],['对店员说；画面拍店员','The shop assistant; the camera shows her'],['对家人说；画面拍家人','His family; the camera shows them']],
   fb:['对。他用话直接跟观众说，画面把食物放在观众眼前，让观众自己看。','Right. His words address viewers directly, while the camera puts the food in front of them to look at.']},
  {tag:'突出 Highlighting',cn:'他举起 100 块钱，手指比「14 欧」，还有花字「得省着点儿花」。这些是为了什么？',en:'He holds up the 100-yuan note, raises a finger for “14 euros”, and adds the caption “I have to spend carefully”. What for?',
   opts:[['让观众一直记得预算','To keep the budget in viewers’ minds',1],['说明他很有钱','To show he is rich'],['教观众换钱','To teach currency exchange']],
   fb:['对。预算是这次挑战的关键，所以一直让观众看得到。','Right. The budget is what the challenge tests, so it stays visible.']},
  {tag:'他的「不同」 His difference',cn:'这条视频用了他和中国观众的什么「不同」？',en:'Which difference does this video use?',
   opts:[['家乡文化：把德国食物介绍给中国观众（带来自己的文化）','Home culture: introducing German food to Chinese viewers (bringing his own culture)',1],['外貌：想变得像中国人','Appearance: trying to look Chinese'],['口味：试着吃中国的东西','Taste: trying Chinese food']],
   fb:['对。这一次，他的「外国」让他成了专家：他不是被测试的人，而是带观众逛超市的向导。','Right. This time being foreign makes him the expert: not the one being tested, but a guide for Chinese viewers.']},
  {type:'think',tag:'想一想 Think',cn:'他说「Kloßmasse……土豆棉签球」「像汤圆一样放到白开水」「果冻 duangduang 的那种东西」。他为什么保留德语词，又用中国的东西来比？什么时候混用语言帮观众看懂，什么时候反而让人看不懂？',en:'He says “Kloßmasse… potato cotton-swab balls”, “put them in boiling water like tangyuan”, “the duangduang jelly kind of thing”. Why keep the German word and also compare with Chinese things? When does mixing languages help viewers follow, and when does it make things harder?'}
 ]};
function ccItems(){return CHOICES[COURSE]||CHOICES[1];}
function ccPicks(){return S.ccPick||(S.ccPick={});}
function ccLeft(){var p=ccPicks();return ccItems().filter(function(q,i){return q.type!=='think'&&p[i]==null;}).length;}
function ccDone(){return ccLeft()===0;}
function goChoices(){document.getElementById('lvbadge').textContent='理解 Understand';renderChoices();show('s-choices');}
function renderChoices(){
  var el=document.getElementById('cc-list'),p=ccPicks(),notes=S.ccNote||{};
  el.innerHTML=ccItems().map(function(q,i){
    var h='<div class="card cc-q" id="ccq-'+i+'"><span class="cc-tag'+(q.type==='think'?' think':'')+'">'+esc(q.tag)+'</span>'
      +'<div class="cc-cn">'+esc(q.cn)+'<span class="en-x">'+esc(q.en)+'</span></div>';
    if(q.hint)h+='<div class="cc-hint">'+esc(q.hint[0])+'<span class="en-x">'+esc(q.hint[1])+'</span></div>';
    if(q.type==='think'){
      h+='<div class="cc-hint">没有标准答案，课上一起讨论。可以先写下你的想法。<span class="en-x">There is no single answer; we will discuss it in class. Jot down your thoughts first.</span></div>'
        +'<textarea class="pl-in" rows="3" placeholder="我的想法…… My thoughts…" oninput="ccNote('+i+',this.value)">'+esc(notes[i]||'')+'</textarea>';
    }else{
      var picked=p[i];
      h+='<div class="cc-opts">'+q.opts.map(function(o,j){var cls='';if(picked!=null){if(o[2])cls=' ok';else if(j===picked)cls=' no';}
        return '<button type="button" class="cc-opt'+cls+'"'+(picked!=null?' disabled':'')+' onclick="ccPick('+i+','+j+')">'+esc(o[0])+'<span class="en-x">'+esc(o[1])+'</span></button>';}).join('')+'</div>';
      if(picked!=null){var ok=!!q.opts[picked][2];h+='<div class="cc-fb">'+(ok?'':'正确答案已标出。 ')+esc(q.fb[0])+'<span class="en-x">'+(ok?'':'The right answer is marked. ')+esc(q.fb[1])+'</span></div>';}
    }
    return h+'</div>';}).join('')
    +'<button type="button" class="pbtn" style="margin-top:6px" onclick="choicesNext()">完成第 2 课 <span>Finish Lesson 2</span> →</button>';
  var left=ccLeft();document.getElementById('cc-left').textContent=left?('还有 '+left+' 题没选 · '+left+' left'):'';
}
function ccPick(i,j){var p=ccPicks();if(p[i]!=null)return;p[i]=j;S.ccPick=p;save();
  var ok=!!ccItems()[i].opts[j][2];try{if(typeof playJudge==='function')playJudge(ok);}catch(e){}
  try{document.getElementById('guide').setAttribute('data-mood',ok?'happy':'oops');}catch(e){}
  renderChoices();var q=document.getElementById('ccq-'+i);if(q&&q.scrollIntoView)q.scrollIntoView({block:'nearest',behavior:'smooth'});}
function ccNote(i,v){S.ccNote=S.ccNote||{};S.ccNote[i]=v;save();}
function choicesNext(){var n=ccLeft();if(n>0){guideSay('think','还有 '+n+' 题没选，先做完再继续。','There are still '+n+' to choose. Finish them first.',5000);
  for(var i=0;i<ccItems().length;i++){var q=ccItems()[i];if(q.type!=='think'&&ccPicks()[i]==null){var c=document.getElementById('ccq-'+i);if(c&&c.scrollIntoView)c.scrollIntoView({block:'center',behavior:'smooth'});break;}}return;}
  finishL1();}

// ══ PLAN MY CHALLENGE (Lesson 3) ══
function goPlan(){document.getElementById('lvbadge').textContent='发帖 Post';var P=S.plan||{};
  ['diff','crit','rounds','aud'].forEach(function(k){var e=document.getElementById('pl-'+k);if(e)e.value=P[k]||'';});
  planMarkDir();show('s-plan');}
function planSave(){var P=S.plan||{};['diff','crit','rounds','aud'].forEach(function(k){var e=document.getElementById('pl-'+k);if(e)P[k]=e.value;});S.plan=P;save();planLeft();}
function planDir(v){var P=S.plan||{};P.dir=v;S.plan=P;save();planMarkDir();planLeft();}
function planMarkDir(){var d=(S.plan||{}).dir;document.querySelectorAll('#pl-dir .pl-opt').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-v')===d);});
  var t=document.getElementById('pl-tool');if(t)t.classList.toggle('pl-tool-on',d==='own');planLeft();}
function planDone(){var P=S.plan||{};return !!(P.dir&&(P.diff||'').trim()&&(P.crit||'').trim());}
function planLeft(){var e=document.getElementById('pl-left');if(!e)return;var P=S.plan||{},m=[];
  if(!(P.diff||'').trim())m.push('1');if(!P.dir)m.push('2');if(!(P.crit||'').trim())m.push('3');
  e.textContent=m.length?('还要填：第 '+m.join('、')+' 题 · Still to do: '+m.join(', ')):'';}

// ══ AUDIENCE CHECK (Lesson 4) ══
function goAud(){document.getElementById('lvbadge').textContent='评论 Comment';var P=S.plan||{},A=S.aud||{};
  document.getElementById('aud-plan').innerHTML='<div class="pl-q">发帖前，你希望观众…… <span class="en-x">Before posting, you hoped…</span></div>'
    +'<div class="pl-h" style="font-size:14px;color:#2B231D">'+(P.aud?esc(P.aud):'（你在「规划我的挑战」里还没写。 You didn’t write this in “Plan my challenge”.）')+'</div>';
  document.getElementById('aud-real').value=A.real||'';audMark();show('s-aud');}
function audSave(){var A=S.aud||{};A.real=document.getElementById('aud-real').value;S.aud=A;save();}
function audFix(v){var A=S.aud||{};A.fix=v;S.aud=A;save();audMark();}
function audMark(){var f=(S.aud||{}).fix;document.querySelectorAll('#aud-fix .pl-opt').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-v')===f);});}
function audDone(){var A=S.aud||{};return !!(A.fix&&(A.real||'').trim());}

// ── CONFIG — replace video URL here ─────────────────────────
var VIDEO_URL = 'https://xhslink.cn/o/65T2WFSXcZ7'; // the app's own share link (works on phones and computers)

document.getElementById('video-link-btn').href = VIDEO_URL;

var MARK_CHECK='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>';
// ── STATE ────────────────────────────────────────────────────
var S={fans:0,unlocked:[1],qIdx:0,qScore:0,qAns:false,qDraft:[],
       stagePick:null,stageAnswers:{},
       dmRound:0,dmScores:[0,0,0],dmTimers:[],
       checkedItems:{},
       qResults:[],quizDone:false,stageCorrect:null,dmDone:[false,false,false],dmWrong:[0,0,0],dmWrongItems:[[],[],[]],
       comment:'',commentChecked:false,l1Done:false,l2Done:false,name:''};

// ── SAVE / LOAD PROGRESS (this browser only) ──────────────────
var SAVE_KEY='navcsm-progress-v1';
var SAVE_FIELDS=['cmpPick','cmpNote','ccPick','ccNote','plan','aud','cv','course','book','prStyle','prNew','goalXP','vid','day','hist','goalDay','recapWeek','learnedW','mist','shBest','f0ref','wk','ch','wallSeen','myWords','badges','newBadge','freeze','prBest','log','remT','rdPage','rdDone','rdAuto','visit','prRounds','games','gamesDone','scriptSeen','cardsDone','cardKnown','srs','prDay','prStreak','xp','stageVer','qPick','qIdx','qDraft','pg','stageMatch','modePicks','modeVer','whyPicks','formDone','fans','unlocked','qScore','qResults','quizDone','videoSeen','watchStep','vocabSaved','qStreak','postIntroSeen','postDone','post','peerDone','stageCorrect','dmScores','dmDone','dmWrong','dmWrongItems','checkedItems','commentFansGiven','postFansGiven','comment','commentChecked','commentImg','langResult','likeGuess','reply','replyTo','replyResult','l1Done','l2Done','name'];
function save(){
  if(typeof goalCheck==='function')goalCheck();
  try{var o={};SAVE_FIELDS.forEach(function(k){o[k]=S[k];});localStorage.setItem(SAVE_KEY,JSON.stringify(o));}catch(e){}
  try{localStorage.setItem('navcsm-courses-v1',JSON.stringify({course:S.course||1,cv:S.cv||{}}));}catch(e){}
  if(typeof taskDoneWatch==='function')setTimeout(taskDoneWatch,0);
}
function load(){
  try{var raw=localStorage.getItem(SAVE_KEY);if(!raw)return;var o=JSON.parse(raw);
    SAVE_FIELDS.forEach(function(k){if(o[k]!==undefined)S[k]=o[k];});}catch(e){}
  try{var c=JSON.parse(localStorage.getItem('navcsm-courses-v1')||'null');if(c){S.course=c.course||1;S.cv=c.cv||{};}}catch(e){}
}
function resetProgress(){
  if(!confirm('确定要清空所有进度重新开始吗？\nClear all progress and start over?'))return;
  try{localStorage.removeItem(SAVE_KEY);localStorage.removeItem('navcsm-courses-v1');}catch(e){}
  location.reload();
}

// ── BACKUP / RESTORE PROGRESS ─────────────────────────────────
// Progress lives only in this browser. A backup code (or file) lets students move it to a new phone,
// or recover it if Safari clears site data. Format: "NAVCSM1." + base64(deflate(JSON of all navcsm-* keys)).
function bkCollect(){var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('navcsm-')===0)o[k]=localStorage.getItem(k);}return o;}
function bkB64(bytes){var s='';for(var i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));return btoa(s);}
function bkUnB64(t){var s=atob(t),b=new Uint8Array(s.length);for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return b;}
function bkPipe(bytes,stream){return new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer().then(function(b){return new Uint8Array(b);});}
function bkEncode(){save();var json=new TextEncoder().encode(JSON.stringify({v:1,t:Date.now(),d:bkCollect()}));
  if(typeof CompressionStream==='undefined')return Promise.resolve('NAVCSM0.'+bkB64(json));
  return bkPipe(json,new CompressionStream('deflate-raw')).then(function(z){return 'NAVCSM1.'+bkB64(z);});}
function bkDecode(code){code=String(code||'').replace(/\s+/g,'');var m=/^NAVCSM([01])\.([A-Za-z0-9+\/=]+)$/.exec(code);
  if(!m)return Promise.reject(new Error('format'));var raw=bkUnB64(m[2]);
  var p=m[1]==='0'?Promise.resolve(raw):bkPipe(raw,new DecompressionStream('deflate-raw'));
  return p.then(function(b){var o=JSON.parse(new TextDecoder().decode(b));if(!o||o.v!==1||typeof o.d!=='object')throw new Error('format');return o;});}
function backupOpen(){wbOpen('<div class="wb-ph">备份和恢复进度 <span>Back up &amp; restore</span></div>'
  +'<div class="me-sub" style="margin:0 0 10px">学习进度只存在这个浏览器里。换手机、清理浏览器之前，先备份一下。<span class="en-auto"> Progress is saved only in this browser. Back it up before you change phones or clear your browser.</span></div>'
  +'<button type="button" class="pbtn" onclick="backupSave()">下载备份文件 Download backup file</button>'
  +'<button type="button" class="sbtn" onclick="backupCopy()">复制备份码 Copy backup code</button>'
  +'<div class="wb-ph" style="margin-top:18px">恢复 <span>Restore</span></div>'
  +'<textarea id="bk-code" rows="3" style="width:100%;border:1px solid #F2DBC6;border-radius:10px;padding:10px;font:12px/1.4 ui-monospace,Menlo,monospace" placeholder="把备份码粘贴到这里 Paste a backup code here" aria-label="Backup code"></textarea>'
  +'<button type="button" class="sbtn" onclick="backupRestore(document.getElementById(\'bk-code\').value)">用备份码恢复 Restore from code</button>'
  +'<label class="sbtn" style="display:block;text-align:center">选择备份文件 Choose backup file<input type="file" accept=".txt,text/plain" hidden onchange="backupFile(this)"></label>');}
function backupSave(){bkEncode().then(function(c){dl('navcsm-backup-'+ymd(new Date())+'.txt',c,'text/plain');toast('备份文件已下载','Backup file downloaded');}).catch(function(){toast('备份失败','Backup failed');});}
function backupCopy(){bkEncode().then(function(c){var ta=document.getElementById('bk-code');if(ta)ta.value=c;
  return (navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(function(){toast('备份码已复制，存到备忘录里','Code copied: keep it in your notes');},function(){if(ta){ta.focus();ta.select();}toast('请手动复制下面的备份码','Please copy the code below');});});}
function backupFile(inp){var f=inp.files&&inp.files[0];if(!f)return;f.text().then(backupRestore);}
function backupRestore(code){bkDecode(code).then(function(o){
    if(!confirm('用这份备份替换现在的进度吗？\nReplace the current progress with this backup?'))return;
    Object.keys(localStorage).filter(function(k){return k.indexOf('navcsm-')===0;}).forEach(function(k){localStorage.removeItem(k);});
    Object.keys(o.d).forEach(function(k){if(k.indexOf('navcsm-')===0&&typeof o.d[k]==='string')localStorage.setItem(k,o.d[k]);});
    location.reload();
  }).catch(function(){toast('备份码不对，请检查','That backup code is not valid');});}
// Ask the browser not to clear our data under storage pressure (Safari/Chrome may grant this for installed apps).
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(function(p){if(!p)navigator.storage.persist();});}catch(e){}

// ── TEACHER MODE: open the page with ?teacher=1 ───────────────
var TEACHER=/[?&#]teacher/.test(location.search+location.hash);

var levels=[
  {id:1,icon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#395C61" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg>',name:'Lesson 2 — 理解 Understand',desc:'看懂铁蛋的视频：理解题 + 视频结构 <span class="en-auto">Understand Tyler\'s video: questions + video structure</span>',bg:'#F5EDE6'},
  {id:2,icon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#8B5221" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"></path></svg>',name:'Lesson 3 — 发帖 Post',desc:'发一条自己的挑战类视频笔记，发到班级墙 <span class="en-auto">Post your own challenge video note and share it</span>',bg:'#F8ECE1'},
  {id:3,icon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#436139" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"></path></svg>',name:'Lesson 4 — 评论 Comment',desc:'弹幕、评论、回复，再给同学的帖子写评论 <span class="en-auto">Danmu, comments, replies + comment on classmates\' posts</span>',bg:'#E5EEE2'},
];

// ── QUIZ DATA ─────────────────────────────────────────────────
var Qs=[
  {tag:'Q1 · 时间和地点',cn:'这条视频发生在哪里？什么时候？',en:'Where and when does this video take place?',
   opts:[{cn:'A. 在中国，Tyler刚来中国不久',en:'In China, shortly after Tyler first arrived'},
         {cn:'B. 在Tyler家里，他在街上接受路人采访那天',en:'At Tyler\'s home, on the day he was interviewed by strangers on the street'},
         {cn:'C. 在Tyler的家里，他决定试一试粉丝的说法、开始改造（染发、换造型）那天',en:'At Tyler\u0027s home, on the day he decided to try what the fans said and started his makeover (dyeing his hair, changing his look)',correct:true},
         {cn:'D. 在录音棚，Tyler录制中文歌曲的那天',en:'In a recording studio, on the day Tyler recorded a Chinese song'}],
   fb:{ok:'Right — the video starts at Tyler\'s home, where he decides to try out what fans said and begins dyeing his hair, drawing his eyebrows and putting in contacts. Place: his home; time: the day he starts the disguise.',no:'The video starts at Tyler\'s home — this is where he decides to give it a try and begins dyeing his hair, drawing his eyebrows, and putting in contacts.',en_ok:'正确——视频发生在Tyler在中国的家里，他在家决定试一试粉丝的说法，开始染发、画眉、戴美瞳。地点：家中；时间：决定开始变装那天。',en_no:'视频从家中开始——Tyler在家里决定试一试粉丝的说法，开始染发、画眉、戴美瞳。地点在国内，时间是变装当天。'}},
  {tag:'Q2 · 铁蛋做了什么，为什么',cn:'Tyler在这条视频里做了什么？他为什么这样做？',en:'What did Tyler do in this video? Why did he do it?',
   opts:[{cn:'A. 他教中文词汇',en:'He teaches Chinese vocabulary'},
         {cn:'B. 他染了黑头发，测试其他人能不能认出他是外国人',en:'He dyed his hair black to test whether other people could recognize that he is a foreigner',correct:true},
         {cn:'C. 他做了一道中国菜',en:'He cooked a Chinese dish'},
         {cn:'D. 他采访了路人',en:'He interviewed people on the street'}],
   fb:{ok:'Right — fans suggested he try to look Chinese since he already sounds Chinese, so he took on the experiment.',no:'Tyler dyed his hair black because fans said: if you sound Chinese, why not look Chinese too?',en_ok:'正确——粉丝对他说：既然声音这么像中国人，为什么不试试外形也像？所以他开始做这个实验。',en_no:'Tyler染黑头发是因为粉丝说——你说话这么像中国人，为什么不试试外形也像？'}},
  {tag:'Q3 · 铁蛋是谁，在跟谁说话',cn:'Tyler是谁？他在对谁说话？',en:'Who is Tyler? Who is he talking to?',
   opts:[{cn:'A. 他是一个在中国生活了17年的美国人，在对中国小红书用户说话',en:'He is an American who has lived in China for 17 years, talking to Chinese Xiaohongshu users',correct:true},
         {cn:'B. 他是中国人，在对外国粉丝说话',en:'He is Chinese, talking to foreign fans'},
         {cn:'C. 他是一个语言老师，在对他的学生说话',en:'He is a language teacher, talking to his students'},
         {cn:'D. 他是一个演员，在表演一个角色',en:'He is an actor, playing a role'}],
   fb:{ok:'Right — Tyler is a foreigner who has lived in China for 17 years and makes videos for Chinese viewers. A foreigner living like a Chinese person is what makes his videos so appealing.',no:'Tyler is American, has lived in China for many years, and his audience is mainly Xiaohongshu users. A foreigner living like a Chinese person is what makes his videos special.',en_ok:'正确——Tyler是在中国生活17年的外国人，专门给中国观众做视频。一个外国人却像中国人一样生活，这是他的视频最吸引人的地方。',en_no:'Tyler是美国人，在中国生活多年，观众主要是小红书用户。一个外国人却像中国人一样生活，这是他的视频最特别的地方。'}},
  {tag:'Q4 · 家人的反应',cn:'Tyler染完头发去见自己的女儿、儿子和丈母娘。他为什么选择见家人，而不是街上不认识的人？',en:'After dyeing his hair, Tyler went to see his daughter, son and mother-in-law. Why did he choose to see his family instead of strangers on the street?',
   opts:[{cn:'A. 因为家人更容易被骗，实验更容易成功',en:'Because family members are easier to fool, so the experiment is more likely to succeed'},
         {cn:'B. 因为丈母娘要求他染头发，所以要给她看结果',en:'Because his mother-in-law asked him to dye his hair, so he wanted to show her the result'},
         {cn:'C. 因为家人最了解他的真实样子，如果连他们都认不出来，说明变化很大',en:'Because his family knows best what he really looks like; if even they can\u0027t recognize him, the change is big',correct:true},
         {cn:'D. 因为他不想让陌生人知道他是外国人',en:'Because he didn\'t want strangers to know he was a foreigner'}],
   fb:{ok:'Right — his family know what he really looks like. If even they didn\'t recognise him, he really does look very different.',no:'Family know Tyler best, so their reaction is the truest test. If even they don\'t recognise him, the makeover really worked.',en_ok:'正确——家人最了解他的真实样子，连家人都没认出来，说明他这次真的变得很像。',en_no:'家人最熟悉Tyler，所以他们的反应是最真实的测试。连家人都没认出他，说明造型改变真的很成功。'}},
  {tag:'Q5 · 观众在聊什么',cn:'网友在评论区主要聊什么？',en:'What do users mainly talk about in the comment section?',
   opts:[{cn:'A. 改造以后他像谁：马斯克、巴斯光年、费翔……',en:'Who he looks like after the makeover: Musk, Buzz Lightyear, Fei Xiang…',correct:true},
         {cn:'B. 他的中文语法对不对',en:'Whether his Chinese grammar is correct'},
         {cn:'C. 最后的花字「伪装失败」',en:'The final on-screen text “伪装失败”'},
         {cn:'D. 他应该染什么颜色的头发',en:'What colour he should dye his hair'}],
   fb:{ok:'Right — most comments are about who he looks like now.',no:'Most comments are about who he looks like after the makeover. Nobody talks about the final caption.',en_ok:'对！大部分评论都在说他现在像谁。',en_no:'大部分评论都在说他改造以后像谁，最后的字幕反而没人评论。'}},
];

// ── STAGING DATA ──────────────────────────────────────────────
var stageData=[
  {id:'greet',label:'打招呼',label_en:'Greeting',
   desc:'视频一开头：「大家好，我是在中国待了17年的老内铁蛋。」',
   desc_en:'At the very start: “Hi everyone, I\u0027m Laonei Tiedan, who has stayed in China for 17 years.”'},
  {id:'premise',label:'动机',label_en:'Motivation',
   desc:'他念观众的留言：「你们留言都说我中文太溜了，说话跟本地大爷大妈似的。」「不看我这一头黄毛，根本听不出来我是个老外。」',
   desc_en:'He quotes viewers: “You all said my Chinese is so fluent, I talk like the local old folks.” “If you don\u0027t look at my blond hair, you can\u0027t tell I\u0027m a foreigner.”'},
  {id:'setup',label:'挑战设定',label_en:'Challenge set-up',
   desc:'「行，今天我就把这黄毛整黑，看看你们到底骗没骗我。」「小助手上线！」',
   desc_en:'“OK, today I\u0027ll dye this blond hair black and see whether you were fooling me.” “Assistant online!”'},
  {id:'make',label:'准备',label_en:'Preparation',
   desc:'老婆帮他染头发、画眉毛、戴美瞳。一边改一边评价：「挺帅的」「有立体感」。',
   desc_en:'His wife dyes his hair and eyebrows and puts in dark contacts. They comment: “pretty handsome”, “so defined”.'},
  {id:'test',label:'挑战过程',label_en:'Challenge process',tag:'可重复<span class="en-x"> can repeat</span>',
   desc:'他出门去见孩子：「这小小小姑娘真好看呐！」再像陌生人一样问丈母娘：「大婶，那个8路车站在哪你知道吗？」',
   desc_en:'He goes out to meet his children: “What a pretty little girl!” Then he asks his mother-in-law like a stranger: “Auntie, do you know where the No. 8 bus stop is?”'},
  {id:'result',label:'结果',label_en:'Result',tag:'可重复<span class="en-x"> can repeat</span>',
   desc:'女儿马上喊「爸爸！」；丈母娘一看就笑，儿子说「这脸型就是太白了」。最后花字：「伪装失败」。',
   desc_en:'His daughter calls “Daddy!” at once; his mother-in-law bursts out laughing, and his son says “The face is just too white.” Then the caption: “伪装失败” (Disguise failed).'}
];

// ── DANMU DATA (3 rounds) ─────────────────────────────────────
// Each item: txt=Chinese comment, en=English gloss, type=target category or 'other'
var dmRounds=[
  {
    task:'第一轮：找出评价铁蛋<strong>语言能力</strong>的评论——提到他说话方式、口音或普通话水平的。选 3 条。',
    task_en:'Round 1: Find comments about Tyler\'s Chinese language ability — how he speaks, his accent, or his Mandarin. Pick 3.',
    target:'language',
    insight:'夸中文时，可以说他像本地人：「跟本地大爷大妈似的」「一听就是大连」。',
    insight_en:'To praise his Chinese, say he sounds local: “like the local old folks”, “you can tell it\u0027s Dalian”.',
    items:[
      {txt:'这普通话太可以了',en:'His Mandarin is seriously impressive',type:'language',col:'#E8F0E6',tc:'#224018'},
      {txt:'大连话太6了',en:'His Dalian accent is so good!',type:'language',col:'#F9F5F2',tc:'#467177'},
      {txt:'这普通话海蛎子味的',en:'His Mandarin has a strong Dalian seaside accent',type:'language',col:'#F7F0EA',tc:'#325156'},
      {txt:'10年老外都到17年了',en:'He used to say "10 years in China", now it\'s 17 — time flies!',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'中文说得也太溜了吧',en:'His Chinese is just too fluent',type:'language',col:'#F9F5F2',tc:'#467177'},
      {txt:'变成马斯克了哥',en:'He turned into Musk, bro',type:'other',col:'#F8ECE1',tc:'#6E5A4B'},
      {txt:'黑色显得更高级了铁蛋儿',en:'The black hair looks more sophisticated, Tyler!',type:'other',col:'#F7E9DD',tc:'#553214'},
      {txt:'他们这一家子太快乐了',en:'This whole family is just so full of joy',type:'other',col:'#F7E9DD',tc:'#553214'},
      {txt:'左眉没画好',en:'The left eyebrow isn\'t drawn quite right',type:'other',col:'#F8F3EF',tc:'#823C20'},
      {txt:'好可爱的老公',en:'What a cute husband',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'哈哈，太有创意了',en:'Haha, so creative!',type:'other',col:'#F8ECE1',tc:'#6E5A4B'},
      {txt:'别说还真挺帅的',en:'I hate to admit it, but he actually looks quite handsome',type:'other',col:'#F7F0EA',tc:'#325156'},
      {txt:'黑头发一下都年轻了',en:'The black hair makes him look so much younger',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'铁蛋你可逗死我了',en:'Tyler you\'re killing me haha',type:'other',col:'#F8F3EF',tc:'#823C20'},
    ]
  },
  {
    task:'第二轮：找出评价铁蛋<strong>外貌造型</strong>的评论——提到他的头发、眼睛、样子或整体改变效果的。选 3 条。',
    task_en:'Round 2: Find comments about Tyler\'s appearance — his hair, eyes, face, or overall look after the transformation. Pick 3.',
    target:'appearance',
    insight:'说外貌可以很直接，夸（「真挺帅的」）或挑小毛病（「左眉没画好」）都可以。',
    insight_en:'Comments on looks can be direct: praise (“really handsome”) or a small flaw (“the left eyebrow is off”) are both fine.',
    items:[
      {txt:'别说还真挺帅的',en:'I hate to admit it, but he actually looks quite handsome',type:'appearance',col:'#F7F0EA',tc:'#325156'},
      {txt:'黑头发一下都年轻了',en:'The black hair makes him look so much younger',type:'appearance',col:'#E8F0E6',tc:'#224018'},
      {txt:'左眉没画好',en:'The left eyebrow isn\'t drawn quite right',type:'appearance',col:'#F8F3EF',tc:'#823C20'},
      {txt:'还是像老外，头发改变也没用',en:'Still looks foreign — changing the hair doesn\'t help',type:'appearance',col:'#F8F3EF',tc:'#823C20'},
      {txt:'但是你的样子一看就知道是老外呦',en:'But one look at your face and you can still tell you\'re a foreigner',type:'appearance',col:'#F8ECE1',tc:'#6E5A4B'},
      {txt:'能看出眼睛还是有点蓝',en:'You can still see his eyes are a bit blue',type:'appearance',col:'#F8ECE1',tc:'#6E5A4B'},
      {txt:'这一打扮年轻了好几岁',en:'This look takes years off him',type:'appearance',col:'#E8F0E6',tc:'#224018'},
      {txt:'黑色显得更高级了铁蛋儿',en:'The black hair looks more sophisticated, Tyler!',type:'appearance',col:'#F7E9DD',tc:'#553214'},
      {txt:'变成马斯克了哥',en:'He turned into Musk, bro',type:'appearance',col:'#F8ECE1',tc:'#6E5A4B'},
      {txt:'你下次可以把肤色调黄一点',en:'Next time, try making your skin tone a bit more yellow',type:'appearance',col:'#F8F3EF',tc:'#823C20'},
      {txt:'今天这个改完也很好看',en:'This new look today is really nice too',type:'appearance',col:'#E8F0E6',tc:'#224018'},
      {txt:'这普通话太可以了',en:'His Mandarin is seriously impressive',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'铁蛋你可逗死我了',en:'Tyler you\'re killing me haha',type:'other',col:'#F7E9DD',tc:'#553214'},
      {txt:'他们这一家子太快乐了',en:'This whole family is just so full of joy',type:'other',col:'#F7E9DD',tc:'#553214'},
      {txt:'大连话太6了',en:'His Dalian accent is so good!',type:'other',col:'#F9F5F2',tc:'#467177'},
      {txt:'中文说得也太溜了吧',en:'His Chinese is just too fluent',type:'other',col:'#F9F5F2',tc:'#467177'},
      {txt:'10年老外都到17年了',en:'He used to say "10 years in China", now it\'s 17 — time flies!',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'哈哈，太有创意了',en:'Haha, so creative!',type:'other',col:'#F8ECE1',tc:'#6E5A4B'},
      {txt:'孩子们好可爱，家庭真幸福',en:'The kids are so cute — what a happy family',type:'other',col:'#E8F0E6',tc:'#224018'},
    ]
  },
  {
    task:'第三轮：找出评价铁蛋<strong>家庭氛围</strong>的评论——提到他和家人的关系、或者视频里温暖幸福感的。选 3 条。',
    task_en:'Round 3: Find comments about Tyler\'s family atmosphere — his relationship with family, or the warm feeling of the video. Pick 3.',
    target:'family',
    insight:'也可以评论家人：「一家人好幸福」。',
    insight_en:'You can also comment on the family: “Such a happy family.”',
    items:[
      {txt:'他们这一家子太快乐了',en:'This whole family is just so full of joy',type:'family',col:'#F7E9DD',tc:'#553214'},
      {txt:'好可爱的老公，好幸福的妻子',en:'Such a cute husband, what a lucky wife',type:'family',col:'#E8F0E6',tc:'#224018'},
      {txt:'铁蛋你可逗死我了',en:'Tyler you\'re killing me haha',type:'other',col:'#F9F5F2',tc:'#467177'},
      {txt:'这家人好可爱啊',en:'This family is just adorable',type:'family',col:'#F7E9DD',tc:'#553214'},
      {txt:'孩子们好可爱，家庭真幸福',en:'The kids are so cute — what a happy family',type:'family',col:'#E8F0E6',tc:'#224018'},
      {txt:'大连话太6了',en:'His Dalian accent is so good!',type:'other',col:'#F9F5F2',tc:'#467177'},
      {txt:'别说还真挺帅的',en:'I hate to admit it, but he actually looks quite handsome',type:'other',col:'#F7F0EA',tc:'#325156'},
      {txt:'这普通话太可以了',en:'His Mandarin is seriously impressive',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'还是像老外，头发改变也没用',en:'Still looks foreign — changing the hair doesn\'t help',type:'other',col:'#F8F3EF',tc:'#823C20'},
      {txt:'左眉没画好',en:'The left eyebrow isn\'t drawn quite right',type:'other',col:'#F8F3EF',tc:'#823C20'},
      {txt:'黑头发一下都年轻了',en:'The black hair makes him look so much younger',type:'other',col:'#E8F0E6',tc:'#224018'},
      {txt:'10年老外都到17年了',en:'He used to say "10 years", now it\'s 17!',type:'other',col:'#E8F0E6',tc:'#224018'},
    ]
  },
];

var DM_ABOUT={"这普通话太可以了": {"cn": "夸他的普通话很好，是在评价语言能力", "en": "praises his Mandarin — it is about his language ability"}, "大连话太6了": {"cn": "夸他的大连话说得好，是在评价语言（方言）能力", "en": "praises his Dalian dialect — it is about his language ability"}, "这普通话海蛎子味的": {"cn": "说他的普通话带大连口音（“海蛎子味”），是在评价语言", "en": "says his Mandarin has a coastal Dalian accent — it is about his language"}, "中文说得也太溜了吧": {"cn": "夸他中文说得流利，是在评价语言能力", "en": "says his Chinese is really fluent — it is about his language ability"}, "10年老外都到17年了": {"cn": "说的是铁蛋在中国生活了多久（以前叫“10年老外”，现在已经17年了），是在说时间过得真快", "en": "is about how long Tyler has lived in China (he used to be “the 10-year foreigner”, now it is 17 years) — it comments on how time flies"}, "变成马斯克了哥": {"cn": "说铁蛋的新造型像马斯克，是在评价他的外貌", "en": "compares Tyler\u0027s new look to Elon Musk — it is about his appearance"}, "黑色显得更高级了铁蛋儿": {"cn": "说黑头发让他看起来更高级，是在评价发色和造型", "en": "says the black hair makes him look classier — it is about his hair and look"}, "左眉没画好": {"cn": "指出左边眉毛没画好，是在评价化妆造型的细节", "en": "points out the left eyebrow isn\u0027t drawn well — it is about a detail of his makeover"}, "别说还真挺帅的": {"cn": "夸他变装后挺帅，是在评价外貌", "en": "says he actually looks handsome — it is about his appearance"}, "黑头发一下都年轻了": {"cn": "说黑头发让他显得年轻，是在评价外貌", "en": "says the black hair makes him look younger — it is about his appearance"}, "还是像老外，头发改变也没用": {"cn": "认为他换了发色还是像外国人，是在评价外貌", "en": "says he still looks foreign despite the new hair — it is about his appearance"}, "但是你的样子一看就知道是老外呦": {"cn": "说他的长相一看就是外国人，是在评价外貌", "en": "says his face still gives him away as a foreigner — it is about his appearance"}, "能看出眼睛还是有点蓝": {"cn": "注意到他的眼睛还是有点蓝，是在评价外貌细节", "en": "notices his eyes are still a bit blue — it is about an appearance detail"}, "这一打扮年轻了好几岁": {"cn": "说这个造型让他年轻了好几岁，是在评价外貌", "en": "says the look takes years off him — it is about his appearance"}, "你下次可以把肤色调黄一点": {"cn": "建议他下次把肤色也调一调，是在评论外貌造型", "en": "suggests adjusting his skin tone next time — it is about his makeover"}, "今天这个改完也很好看": {"cn": "夸改完的造型好看，是在评价外貌", "en": "says the new look is nice — it is about his appearance"}, "他们这一家子太快乐了": {"cn": "说这一家人很快乐，是在评价家庭氛围", "en": "says the whole family is so happy — it is about the family atmosphere"}, "好可爱的老公": {"cn": "夸铁蛋是个可爱的老公，说的是他在家庭里的角色", "en": "calls Tyler a cute husband — it is about his role in the family"}, "好可爱的老公，好幸福的妻子": {"cn": "夸老公可爱、妻子幸福，是在评价夫妻关系和家庭", "en": "praises the cute husband and happy wife — it is about the couple and the family"}, "这家人好可爱啊": {"cn": "夸这家人可爱，是在评价家庭", "en": "says the family is adorable — it is about the family"}, "孩子们好可爱，家庭真幸福": {"cn": "夸孩子可爱、家庭幸福，是在评价家庭氛围", "en": "praises the kids and the happy family — it is about the family atmosphere"}, "哈哈，太有创意了": {"cn": "夸视频的点子有创意，是在评价视频", "en": "praises the video\u0027s creative idea — it is about the video itself"}, "铁蛋你可逗死我了": {"cn": "说铁蛋太搞笑了，是对他本人和视频好笑的反应", "en": "says Tyler is hilarious — it is a reaction to him and the video being funny"}};
var DM_CAT={"这普通话太可以了": "language", "大连话太6了": "language", "这普通话海蛎子味的": "language", "中文说得也太溜了吧": "language", "10年老外都到17年了": "time", "变成马斯克了哥": "appearance", "黑色显得更高级了铁蛋儿": "appearance", "左眉没画好": "appearance", "别说还真挺帅的": "appearance", "黑头发一下都年轻了": "appearance", "还是像老外，头发改变也没用": "appearance", "但是你的样子一看就知道是老外呦": "appearance", "能看出眼睛还是有点蓝": "appearance", "这一打扮年轻了好几岁": "appearance", "你下次可以把肤色调黄一点": "appearance", "今天这个改完也很好看": "appearance", "他们这一家子太快乐了": "family", "好可爱的老公": "family", "好可爱的老公，好幸福的妻子": "family", "这家人好可爱啊": "family", "孩子们好可爱，家庭真幸福": "family", "哈哈，太有创意了": "creative", "铁蛋你可逗死我了": "funny"};
var DM_CAT_CN={language:'语言',appearance:'外貌',family:'家庭',time:'在中国的时间',creative:'视频创意',funny:'搞笑'};
var DM_CAT_EN={language:'his Chinese',appearance:'his looks',family:'his family',time:'his time in China',creative:'the video idea',funny:'a joke'};
function dmPop(scr,el,ok,txt,en){
  var sr=scr.getBoundingClientRect(),er=el.getBoundingClientRect();
  var p=document.createElement('span');p.className='dm-pop '+(ok?'dm-pop-ok':'dm-pop-no');p.textContent=txt;if(en){var e=document.createElement('span');e.className='dm-pop-en';e.textContent=en;p.appendChild(e);}
  p.style.left=Math.max(4,Math.min(sr.width-190,er.left-sr.left+er.width/2-60))+'px';p.style.top=Math.max(2,er.top-sr.top-(en?44:28))+'px';
  scr.appendChild(p);setTimeout(function(){if(p.parentNode)p.parentNode.removeChild(p);},1700);
}
var DM_TARGET_CN={language:'语言能力',appearance:'外貌造型',family:'家庭氛围'};
var DM_TARGET_EN={language:'language ability',appearance:'appearance',family:'family atmosphere'};


// ── REAL COMMENT DATA (from the video's comment section; usernames anonymised) ──
var REAL_COMMENTS=[
  {id:'img',who:'网友A',img:true,cn:'[图片评论] 巴斯光年的图 + 染黑头发后铁蛋的截图',en:'[Picture comment] A picture of Buzz Lightyear + a screenshot of Tiedan after dyeing his hair black',likes:2244,replies:'5+',
   why:'只发两张图做对比，很好笑。',why_en:'Just two pictures side by side. Funny.'},
  {id:'young',who:'网友B',cn:'为啥染了黑头发显得更年轻了呢[表情]',en:'Why does dyeing his hair black make him look younger? [emoji]',likes:1491,replies:21,
   why:'问了一个问题，大家都来回答。',why_en:'It asks a question, so people answer.'},
  {id:'musk',who:'网友C',cn:'变成马斯克了哥 [表情包]',en:'You\u0027ve turned into Musk, bro [meme]',likes:1305,replies:18,
   why:'短、好笑，说他像谁。',why_en:'Short, funny, says who he looks like.'},
  {id:'feixiang',who:'网友D',cn:'铁蛋还是黑头发显得你高级，有点像费翔[表情]',en:'Tiedan, black hair still makes you look classy; you look a bit like Fei Xiang [emoji]',likes:834,replies:14,
   why:'叫他“铁蛋”，像朋友；还说他像谁。',why_en:'Calls him “Tiedan” like a friend, and says who he looks like.'},
  {id:'euro',who:'网友E',cn:'真变成欧洲人的感觉',en:'It really feels like he became a European',likes:200,replies:2,
   why:'没有新意，别人接不上话。',why_en:'Nothing new; nothing for others to add.'},
  {id:'cao',who:'网友F',cn:'戴隐形眼镜的时候好像听到了个“cao”，可能是听错了（无恶意）',en:'When he put in the contact lenses I seemed to hear a “cao”; maybe I misheard (no offense)',likes:8,replies:3,
   why:'只说一个尴尬的小细节，大家不感兴趣。',why_en:'Only an awkward little detail; few people care.'}
];
var REAL_THREAD=[
  {who:'网友G',cn:'下巴上缺一个漩涡[表情]',en:'Only missing a swirl on the chin [emoji]',likes:137},
  {who:'网友A（原评论者）',cn:'回复 网友G：你给安排下[表情]',en:'Reply to User G: You arrange it for him [emoji]',likes:0},
  {who:'网友H',cn:'啊对，就是他！我说怎么这么眼熟！[表情]',en:'Ah right, it\u0027s him! No wonder he looked so familiar! [emoji]',likes:15},
  {who:'网友A（原评论者）',cn:'回复 网友H：对哈[表情]',en:'Reply to User H: Right [emoji]',likes:0},
  {who:'网友I',cn:'有点像',en:'Looks a bit like',likes:0}
];
var IMG_COMMENT=['img/4c7ab1c40d.jpg','img/af5172b747.jpg'];
var REPLY_TARGETS=['young','musk','feixiang'];
function rcById(id){for(var i=0;i<REAL_COMMENTS.length;i++)if(REAL_COMMENTS[i].id===id)return REAL_COMMENTS[i];}
function fmtN(n){return typeof n==='number'?n.toLocaleString('en-US'):n;}
var HEART='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"></path></svg>';
function avatar(label,cls){var m=label.match(/[A-Z]/);var ch=label==='我'?'我':(m?m[0]:label.charAt(0));return '<span class="fav '+(cls||'')+'" aria-hidden="true">'+esc(ch)+'</span>';}

// ── WHY THE LIKES: one real comment, possible reasons (multi-select) ──
var WHY_OPTS=[
 {cn:'发布时间早，看到的人多',en:'Posted early, so many people saw it',luck:1},
 {cn:'图片直观，一看就懂',en:'The pictures are clear; you get it at a glance'},
 {cn:'对比贴切，确实很像',en:'The comparison is fitting; he really looks like him'},
 {cn:'形象熟悉：大家都认识巴斯光年',en:'Familiar image: everyone knows Buzz Lightyear'},
 {cn:'内容有趣，让人发笑',en:'The content is fun and makes people laugh'},
 {cn:'便于接话，引发回复',en:'Easy to reply to; it gets people replying'}
];
var whyPick={},whyDone=false;
function goLikes(){
  whyPick=Object.assign({},S.whyPicks||{});whyDone=!!S.likeGuess;document.getElementById('lvbadge').textContent='评论 Comment';
  document.getElementById('lk-pics').innerHTML='<img src="'+IMG_COMMENT[0]+'" alt="巴斯光年 Buzz Lightyear"><img src="'+IMG_COMMENT[1]+'" alt="铁蛋 Tyler">';
  document.getElementById('lk-hero-n').innerHTML=HEART+' 2,244';
  renderWhy();toggleWhyEn(false);document.getElementById('likes-after').style.display=whyDone?'block':'none';
  var b=document.getElementById('why-btn');b.style.display=whyDone?'none':'';b.disabled=!Object.keys(whyPick).some(function(k){return whyPick[k];});
  show('s-likes');
}
function toggleWhyEn(force){var sc=document.getElementById('s-likes');var on=force===undefined?!sc.classList.contains('full-en'):force;
  sc.classList.toggle('full-en',on);var b=document.getElementById('why-en-btn');b.textContent=on?'🌐 Hide English':'🌐 Show full English';b.setAttribute('aria-pressed',on?'true':'false');}
function renderWhy(){
  document.getElementById('why-opts').innerHTML=WHY_OPTS.map(function(o,i){
    var on=whyDone||whyPick[i];
    return '<button type="button" class="why-opt'+(on?' on':'')+(whyDone?' done dis':'')+'" aria-pressed="'+(on?'true':'false')+'" onclick="toggleWhy('+i+')">'
      +'<span class="why-box" aria-hidden="true">'+(on?'✓':'')+'</span><span><span class="why-cn">'+o.cn+'</span><span class="why-en">'+o.en+'</span></span>'
      +(whyDone?'<span class="why-tag'+(o.luck?' luck':'')+'">'+(o.luck?'运气 luck':'可以学 learnable')+'</span>':'')+'</button>';
  }).join('');
}
function toggleWhy(i){if(whyDone)return;whyPick[i]=!whyPick[i];S.whyPicks=Object.assign({},whyPick);save();renderWhy();
  document.getElementById('why-btn').disabled=!Object.keys(whyPick).some(function(k){return whyPick[k];});}
function checkWhy(){
  whyDone=true;S.likeGuess='why';save();renderWhy();fxJudge(true);
  document.getElementById('why-btn').style.display='none';
  document.getElementById('likes-after').style.display='block';
  guideSay('happy','都有可能！写评论时，试试「可以学的」那几点。','All are possible! When writing a comment, try the points under “学得来的” (can be learned).',6000);
}

// ── COMMENT SECTION PREVIEW + REPLY ──
var replyOpen=null;
function goReply(){
  if(!S.comment){var v=document.getElementById('comment-input').value.trim();if(v)S.comment=v;}
  replyOpen=null;renderFeed();renderSubmit();show('s-reply');
}
function feedItem(c,extra){
  return '<div class="f-item">'+avatar(c.who)+'<div class="f-body"><div class="f-who">'+esc(c.who)+'</div>'
    +'<div class="f-text'+(c.img?' lk-img':'')+'" data-en="'+escAttr(c.en)+'">'+esc(c.cn)+'</div>'
    +'<div class="f-meta">'+(c.replies?'<span>'+c.replies+' 条回复</span>':'')
    +'<button type="button" class="f-reply-btn" onclick="openReply(\''+c.id+'\')">回复</button></div>'+(extra||'')+'</div>'
    +'<div class="f-like" aria-label="'+fmtN(c.likes)+' 赞">'+HEART+'<span>'+fmtN(c.likes)+'</span></div></div>';
}
function myReplyHtml(id){
  var h='';
  if(S.reply&&S.replyTo===id){
    var c=rcById(id);
    h+='<div class="f-item f-sub f-mine">'+avatar('我','fav-me')+'<div class="f-body"><div class="f-who">'+esc(S.name||'你')+' <span class="f-tag">刚刚 · 你的回复 Your reply</span></div>'
      +'<div class="f-text">回复 <span class="f-at">'+esc(c.who)+'</span>：'+esc(S.reply)+'</div><div class="f-meta"><span>刚刚</span></div>';
    var warns=(S.replyResult||[]).filter(function(r){return r.lv==='warn'||r.lv==='tip';});
    if(warns.length)h+=warns.map(function(r){return '<div class="lc-item lc-'+r.lv+'" style="margin-top:8px"><span class="lc-mark" aria-hidden="true">'+LV_MARK[r.lv]+'</span><div class="lc-body" data-en="'+escAttr(r.en)+'">'+esc(r.cn)+'</div></div>';}).join('');
    else h+='<div class="lc-item lc-ok" style="margin-top:8px"><span class="lc-mark" aria-hidden="true">✓</span><div class="lc-body" data-en="Language check passed.">语言检查通过。</div></div>';
    h+='</div></div>';
  }
  if(replyOpen===id){
    h+='<div class="reply-box"><label class="f-who" for="reply-input">回复 '+esc(rcById(id).who)+'</label>'
      +'<textarea class="comment-area" id="reply-input" style="min-height:64px;margin:6px 0 8px" placeholder="写一句回复…">'+(S.replyTo===id&&S.reply?esc(S.reply):'')+'</textarea>'
      +'<div class="emoji-bar" style="margin-bottom:8px">'+emojiBarHtml('reply-input')+'</div>'
      +'<div class="err" id="reply-err">请先写一句回复。 Write a reply first.</div>'
      +'<button type="button" class="pbtn" style="min-height:44px;padding:10px" onclick="postReply(\''+id+'\')">发布 Post</button></div>';
  }
  return h;
}
function renderFeed(){
  var h='<div class="feed-h">共 1,263 条评论</div>';
  if(S.comment||S.commentImg){
    h+='<div class="f-item f-mine">'+avatar('我','fav-me')+'<div class="f-body"><div class="f-who">'+esc(S.name||'你')+' <span class="f-tag">刚刚 · 你的评论 Your comment</span></div>'
      +(S.comment?'<div class="f-text">'+esc(S.comment)+'</div>':'')+(S.commentImg?'<img class="f-img" src="'+S.commentImg+'" alt="你的评论图片">':'')+'<div class="f-meta"><span>刚刚</span></div></div><div class="f-like">'+HEART+'<span>0</span></div></div>';
  } else {
    h+='<div class="f-empty">你还没有写评论。 You have not written a comment yet.</div>';
  }
  REPLY_TARGETS.forEach(function(id){h+=feedItem(rcById(id),myReplyHtml(id));});
  document.getElementById('feed').innerHTML=h;
}
function openReply(id){
  replyOpen=(replyOpen===id)?null:id;renderFeed();
  var t=document.getElementById('reply-input');if(t)t.focus();
}
function postReply(id){
  var v=document.getElementById('reply-input').value.trim();
  if(!v){document.getElementById('reply-err').classList.add('on');return;}
  S.reply=v;S.replyTo=id;S.replyResult=langCheck(v,{minHan:2});save();
  replyOpen=null;renderFeed();renderSubmit();
  var nWarn=S.replyResult.filter(function(r){return r.lv==='warn';}).length;
  if(nWarn)guideSay('think','回复发出去了！语言检查有 '+nWarn+' 个地方可以改，点「回复」可以重新写。','Reply posted! The language check found '+nWarn+' thing(s) to fix — tap “Reply” to rewrite it.',7000);
  else guideSay('happy','回复发出去了！你是在接对方的话吗？','Your reply is sent! Are you picking up on what they said?',7000);
}


// ── LEVEL 2: POSTER ──────────────────────────────────────────
// Link to the class Padlet wall (or open the site with ?padlet=<link>)
var PADLET_URL='https://padlet.com/jiahangwuphd/anecdote-genre-posts-s0243s6kxpr9vb0k1o5a';
(function(){var m=location.search.match(/[?&]padlet=([^&]+)/);if(m){try{PADLET_URL=decodeURIComponent(m[1]);}catch(e){}}})();
var TAG_SUGG=['#我的中国故事','#留学生日常','#学中文','#外国人在中国','#第一次'];
var ANAT=[
 {k:'标题 Title',c:'#1F1A17',cn:'「我的新形象有没有很惊艳」——用一个问题当标题，观众忍不住想回答“惊艳”还是“不惊艳”。',en:'「我的新形象有没有很惊艳」: using a question as the title, viewers can\u0027t help wanting to answer “stunning” or “not stunning”.'},
 {k:'封面 Cover',c:'#974221',cn:'封面也在说话：有网友只看了封面就评论「还以为马斯克在小红书开号了」。',en:'The cover also speaks: one user only saw the cover and commented “I thought Musk had opened a Xiaohongshu account”.'},
 {k:'① 打招呼 Greeting',c:'#776151',cn:'「大家好，我是在中国待了17年的老内铁蛋」',en:'“Hi everyone, I\u0027m Laonei Tiedan, who has stayed in China for 17 years”'},
 {k:'② 动机 Motivation',c:'#436139',cn:'用观众的留言开头：「你们留言都说……」',en:'Start with the viewers\u0027 comments: “You all said in the comments…”'},
 {k:'③ 挑战设定 Challenge set-up',c:'#8B5221',cn:'「今天我就……，看看……」「小助手上线」',en:'“Today I\u0027ll…, and see…”, “The little assistant is online”'},
 {k:'④ 准备 Preparation',c:'#B0512C',cn:'一边改一边评价：「挺帅的」「有立体感」',en:'Comment while making the change: “pretty handsome”, “has a three-dimensional look”'},
 {k:'⑤ 挑战过程 Challenge process',c:'#395C61',cn:'问别人：「看起来像……吗？」（试了两次）（可以重复）',en:'Ask others: “Do I look like…?” (tried twice) (can repeat)'},
 {k:'⑥ 结果 Result',c:'#81535E',cn:'只用一行花字：「伪装失败」',en:'Only one line of on-screen text: “伪装失败”'},
 {k:'互动 Interaction',c:'#395C61',cn:'评论区有一千多条评论，大部分是网友之间在聊：他像谁？口音是哪儿的？',en:'The comment section has over a thousand comments; most are users chatting with each other: who does he look like? Where is his accent from?'},
 {k:'话题标签 Hashtags',c:'#615043',cn:'视频笔记常常在结尾加 2–3 个话题标签，让更多人搜到，比如 #我的中国故事。',en:'Video notes often add 2–3 hashtags at the end so more people can find them, e.g. #我的中国故事.'}
];
function renderPostMenu(){
  var h=taskItem(1,'认识一条视频笔记','Anatomy of a video note','看铁蛋的视频笔记由哪几部分组成',S.postIntroSeen?'已看':'未开始',!!S.postIntroSeen,"tJump('postintro')")
   +taskItem(2,'做视频笔记并发到班级墙','Make &amp; share my video note','发一条视频笔记，用挑战类结构写',S.postDone?'已发布':(S.post&&S.post.title?'写了一半':'未开始'),!!S.postDone,"tJump('post')");
  document.getElementById('post-tasks').innerHTML=h;
}
function goPostIntro(){
  S.postIntroSeen=true;save();
  document.getElementById('lvbadge').textContent='发帖 Post';
  var row=function(a){return '<div class="anat-row" style="border-left-color:'+a.c+'"><div class="anat-k" style="color:'+a.c+'">'+a.k+'</div><div class="anat-v" data-en="'+escAttr(a.en)+'">'+esc(a.cn)+'</div></div>';};
  document.getElementById('anat0').innerHTML=ANAT.slice(0,2).map(row).join('');
  document.getElementById('anat1').innerHTML=ANAT.slice(2,7).map(row).join('');
  document.getElementById('anat2').innerHTML=ANAT.slice(7).map(row).join('');
  show('s-postintro');
}
function postDefaults(){if(!S.post)S.post={fmt:'video',ctext:'',title:'',greet:'',hook:'',setup:'',make:'',test:'',result:'',q:'',tags:'',cover:''};return S.post;}
function goPost(){
  var P=postDefaults();
  document.getElementById('lvbadge').textContent='发帖 Post';
  ['title','greet','hook','setup','make','test','result','q','tags','ctext'].forEach(function(k){var e=document.getElementById('pf-'+k);if(!e)return;document.getElementById('pf-'+k).value=P[k]||'';});
  document.getElementById('emoji-bar-post').innerHTML=emojiBarHtml('post');
  document.getElementById('tag-sugg').innerHTML=TAG_SUGG.map(function(t){return '<button type="button" class="tag-chip" onclick="addTag(\''+t+'\')">'+t+'</button>';}).join('');
  setPostFmt(P.fmt,true);postInput(true);
  document.getElementById('post-result').style.display='none';
  show('s-post');
}
var postFocus='pf-make';
document.addEventListener('focusin',function(e){if(e.target&&/^pf-(hook|setup|make|test|result|title|q)$/.test(e.target.id))postFocus=e.target.id;});
function insertPostEmoji(e){insertEmoji(postFocus,e);postInput();}
function addTag(t){var el=document.getElementById('pf-tags');if(el.value.indexOf(t)>=0)return;el.value=(el.value.trim()+' '+t).trim();postInput();}
function setPostFmt(f,quiet){
  var P=postDefaults();P.fmt='video';if(!quiet)save();
  document.getElementById('fmt-hint').innerHTML='<div class="rich-tip" data-en="Post a video note: under 1 minute, with Chinese subtitles; you don&#x27;t have to show your face. Upload the video on the class wall. Below, write the title and subtitle script by stage.">发一条视频笔记：1 分钟以内，配中文字幕，可以不露脸。视频在班级墙上传。下面按阶段写标题和字幕稿。</div>';
  document.getElementById('pf-cover-wrap').innerHTML='';
}
function pickCover(input){
  var f=input.files&&input.files[0];if(!f)return;var rd=new FileReader();
  rd.onload=function(){var img=new Image();img.onload=function(){var M=800,k=Math.min(1,M/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);postDefaults().cover=c.toDataURL('image/jpeg',0.82);save();renderCover();};img.src=rd.result;};
  rd.readAsDataURL(f);input.value='';
}
function removeCover(){postDefaults().cover='';save();renderCover();}
function renderCover(){var el=document.getElementById('pf-cover-prev');if(!el)return;var c=postDefaults().cover;el.innerHTML=c?'<div class="img-thumb"><img src="'+c+'" alt="封面图"><button type="button" class="img-x" aria-label="删除封面" onclick="removeCover()">×</button></div>':'';}
function postInput(quiet){
  var P=postDefaults();['title','greet','hook','setup','make','test','result','q','tags','ctext'].forEach(function(k){if(!document.getElementById('pf-'+k))return;P[k]=document.getElementById('pf-'+k).value;});
  var n=(P.title||'').length;var cc=document.getElementById('pf-title-count');
  cc.textContent=n+' / 20';cc.className='pf-count'+(n>20?' over':'');
  if(!quiet)save();
}
function postTags(t){return (t||'').match(/#[^\s#]+/g)||[];}
function postBody(P){return [P.greet,P.hook,P.setup,P.make,P.test,P.result].filter(function(x){return x&&x.trim();}).join('\n\n')+(P.q?'\n\n'+P.q:'')+(postTags(P.tags).length?'\n\n'+postTags(P.tags).join(' '):'');}
function checkPost(){
  postInput();var P=postDefaults(),out=[];
  var miss=[];if(!P.title.trim())miss.push('标题');[['greet','打招呼'],['hook','动机'],['setup','挑战设定'],['make','准备'],['test','挑战过程'],['result','结果']].forEach(function(x){if(!(P[x[0]]||'').trim())miss.push(x[1]);});if(!P.q.trim())miss.push('互动问题');
  if(miss.length)out.push({lv:'warn',cn:'还没写：'+miss.join('、')+'。',en:'Still missing: '+miss.join(', ')+'.'});
  else out.push({lv:'ok',cn:'结构完整：标题、打招呼、动机、挑战设定、准备、挑战过程、结果、互动问题都有了。',en:'Complete structure: it has the title, greeting, motivation, challenge set-up, preparation, challenge process, result and the interactive question.'});
  if(P.title.length>20)out.push({lv:'warn',cn:'标题有 '+P.title.length+' 个字，小红书标题最多 20 个字，删短一点。',en:'Your title has '+P.title.length+' characters; Xiaohongshu titles allow at most 20.'});
  var tg=postTags(P.tags);
  if(tg.length<2)out.push({lv:'tip',cn:'加 2–3 个话题标签（用 # 开头），让更多人看到你的视频笔记。',en:'Add 2–3 hashtags (starting with #) so more people see your video note.'});
  else if(tg.length>5)out.push({lv:'tip',cn:'话题标签有点多，留 2–3 个最相关的就好。',en:'There are a few too many hashtags; keeping the 2–3 most relevant is enough.'});
  else out.push({lv:'ok',cn:'话题标签：'+tg.join(' '),en:'Hashtags: '+tg.join(' ')});
  if(P.q&&!/[？?吗呢吧]/.test(P.q))out.push({lv:'tip',cn:'互动问题最好是一个真正的问句（用「？」「吗」「呢」），别人才知道要回答。',en:'The interactive question should be a real question (use “？”, “吗” or “呢”), so others know to answer.'});
  var text=[P.title,P.greet,P.hook,P.setup,P.make,P.test,P.result,P.q].join('\n');
  langCheck(text,{minHan:30,noun:'视频笔记'}).forEach(function(r){if(!/长度合适|用中文写作/.test(r.cn))out.push(r);});
  P.checked=out;save();
  document.getElementById('post-check').innerHTML=out.map(function(r){return '<div class="lc-item lc-'+r.lv+'"><span class="lc-mark" aria-hidden="true">'+LV_MARK[r.lv]+'</span><div class="lc-body" data-en="'+escAttr(r.en)+'">'+esc(r.cn)+'</div></div>';}).join('');
  renderNotePreview();renderPublish();
  document.getElementById('post-result').style.display='block';
  document.getElementById('post-check-btn').textContent='修改后重新检查 Check again →';
  var nWarn=out.filter(function(r){return r.lv==='warn';}).length;
  fxJudge(!nWarn);
  if(nWarn)guideSay('think','还有 '+nWarn+' 个地方要改，改完再检查一次。','There are '+nWarn+' thing(s) to fix — revise and check again.',7000);
  else guideSay('happy','写好了！看看预览，然后发到班级墙。','Done! Look at the preview, then post it to the class wall.',7000);
  pgSet('s-post',3);
}
function renderNotePreview(){
  var P=postDefaults();
  var cover=P.fmt==='video'
    ?'<div class="nc-cover nc-video"><svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"></path></svg><span>'+(P.ctext?esc(P.ctext):'视频笔记 · 在班级墙上传视频')+'</span></div>'
    :(P.cover?'<img class="nc-img" src="'+P.cover+'" alt="封面">':'<div class="nc-cover nc-text">'+esc(P.title||'我的视频笔记')+'</div>');
  var tg=postTags(P.tags);
  var body=[P.greet,P.hook,P.setup,P.make,P.test,P.result].filter(function(x){return x&&x.trim();}).join('\n\n')+(P.q?'\n\n'+P.q:'');
  document.getElementById('note-preview').innerHTML='<div class="nc-head"><span class="fav fav-me">我</span><span class="nc-name">'+esc(S.name||'你')+'</span><span class="nc-follow">关注</span></div>'+cover
    +'<div class="nc-body"><div class="nc-title">'+esc(P.title||'（标题）')+'</div>'
    +'<div class="nc-text-body">'+esc(body).replace(/\n/g,'<br>')+'</div>'
    +(tg.length?'<div class="nc-tags">'+tg.map(esc).join(' ')+'</div>':'')
    +'<div class="nc-date">刚刚</div></div>'
    +'<div class="nc-bar"><span class="nc-say">说点什么…</span><span>'+HEART+'0</span><span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"></path></svg>0</span><span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"></path></svg>0</span></div>';
}
function renderPublish(){
  var P=postDefaults(),el=document.getElementById('post-publish');
  var h='<div class="dim-h"><span class="dim-num">↗</span><div><div class="dim-title">发到班级墙 <span class="dim-en">Post to the class wall</span></div>'
   +'<div class="dim-sub" data-en="Copy the title and main text, open the class wall (Padlet), create a new post and paste them in, then upload the cover or video.">复制标题和正文，打开班级墙（Padlet），新建帖子粘贴进去，再上传封面或视频。</div></div></div>'
   +'<div class="sf-row"><div class="sf-body"><div class="f-who">标题 Title</div><div class="sf-val">'+esc(P.title)+'</div></div><button type="button" class="sf-copy" onclick="copyText(postDefaults().title,this)">复制</button></div>'
   +'<div class="sf-row"><div class="sf-body"><div class="f-who">正文（含问题和标签）Body (with question &amp; hashtags)</div><div class="sf-val" style="white-space:pre-line">'+esc(postBody(P))+'</div></div><button type="button" class="sf-copy" onclick="copyText(postBody(postDefaults()),this)">复制</button></div>'
   +(P.fmt==='image'&&P.cover?'<div class="sf-row"><div class="sf-body"><div class="f-who">封面图 Cover image</div><img class="f-img" src="'+P.cover+'" alt="封面"></div><a class="sf-copy" download="my-note-cover.jpg" href="'+P.cover+'">下载</a></div>':'')
   +(PADLET_URL?'<a class="pbtn doc-link" href="'+escAttr(PADLET_URL)+'" target="_blank" rel="noopener">打开班级墙 Open the class wall</a>'
     :'<div class="f-empty">老师还没有设置班级墙链接。 The teacher has not added the class wall link yet.</div>')
   +'<label class="confirm-row"><input type="checkbox" id="post-done-chk" '+(S.postDone?'checked':'')+' onchange="markPosted(this.checked)"> 我已经发到班级墙了 I have posted it on the class wall</label>'
   +'<button type="button" class="pbtn" id="post-next" style="margin-top:12px;'+(S.postDone?'':'display:none')+'" onclick="backToHub()">下一步：Lesson 4 评论 Next: Lesson 4 Comment →</button>';
  el.innerHTML=h;
}
function markPosted(v){
  S.postDone=!!v;var nb=document.getElementById('post-next');if(nb)nb.style.display=S.postDone?'':'none';if(S.postDone){unlock(3);if(!S.postFansGiven){S.postFansGiven=true;addFans(50);}feedbackBar(true,'发布成功！','Posted!',50);}save();renderHub();
  if(S.postDone){fxJudge(true);guideSay('happy','发布成功！接下来写评论，也评论一下同学吧。','Posted! Next, write comments, and comment on your classmates too.',8000);}
}
function peerCheck(v){S.peerDone=v;save();document.getElementById('peer-next').style.display=v?'':'none';
  if(v){fxJudge(true);guideSay('happy','太棒了！同学的视频笔记更热闹了。','Great! Your classmates'+String.fromCharCode(39)+' video notes are livelier now.',6000);}}
function goPeer(){
  document.getElementById('lvbadge').textContent='评论 Comment';
  document.getElementById('peer-box').innerHTML=(PADLET_URL?'<a class="pbtn doc-link" href="'+escAttr(PADLET_URL)+'" target="_blank" rel="noopener">打开班级墙 Open the class wall</a>'
     :'<div class="f-empty">老师还没有设置班级墙链接。 The teacher has not added the class wall link yet.</div>')
    +'<label class="confirm-row"><input type="checkbox" '+(S.peerDone?'checked':'')+' onchange="peerCheck(this.checked)"> 我已经评论了两位同学，也回复了一条评论 I commented on two classmates and replied to one comment</label>'
    +'<button type="button" class="pbtn" id="peer-next" style="margin-top:12px;'+(S.peerDone?'':'display:none')+'" onclick="showWriteSummary()">查看完成总结 See the summary →</button>';
  show('s-peer');
}

// ── RICH COMMENTS: emoji + image ──────────────────────────────
var EMOJIS=["😂","🤣","😭","🥹","😍","👍","👏","🔥","💯","❤️","🤔","😮","🙈","✨","🐶"];
// iPhone-style emoji keyboard: a quick row of recent emoji + a full keyboard with categories.
var EKB=[{"k":"smile","ic":"😀","n":"笑脸与人物","e":["😀","😃","😄","😁","😆","😅","🤣","😂","🙂","🙃","🫠","😉","😊","😇","🥰","😍","🤩","😘","😗","☺️","😚","😙","🥲","😋","😛","😜","🤪","😝","🤑","🤗","🤭","🫢","🫣","🤫","🤔","🫡","🤐","🤨","😐","😑","😶","🫥","😏","😒","🙄","😬","😮‍💨","🤥","😌","😔","😪","🤤","😴","😷","🤒","🤕","🤢","🤮","🤧","🥵","🥶","🥴","😵","😵‍💫","🤯","🤠","🥳","🥸","😎","🤓","🧐","😕","🫤","😟","🙁","☹️","😮","😯","😲","😳","🥺","🥹","😦","😧","😨","😰","😥","😢","😭","😱","😖","😣","😞","😓","😩","😫","🥱","😤","😡","😠","🤬","😈","👿","💀","☠️","💩","🤡","👹","👺","👻","👽","👾","🤖","😺","😸","😹","😻","😼","😽","🙀","😿","😾","🙈","🙉","🙊","👋","🤚","🖐️","✋","🖖","🫱","🫲","👌","🤌","🤏","✌️","🤞","🫰","🤟","🤘","🤙","👈","👉","👆","👇","☝️","🫵","👍","👎","✊","👊","🤛","🤜","👏","🙌","🫶","👐","🤲","🤝","🙏","✍️","💅","🤳","💪","👀","👁️","👅","👄","🫦","👶","🧒","👦","👧","🧑","👱","👨","🧔","👩","🧓","👴","👵","🙋","🙆","🙅","🤷","🤦","🙇","💁","🧏","👯","💃","🕺","👫","👭","👬","💏","💑","👪"]},{"k":"animal","ic":"🐻","n":"动物与自然","e":["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐻‍❄️","🐨","🐯","🦁","🐮","🐷","🐸","🐵","🐔","🐧","🐦","🐤","🦆","🦅","🦉","🐺","🐗","🐴","🦄","🐝","🐛","🦋","🐌","🐞","🐢","🐍","🦖","🐙","🦑","🦀","🐠","🐟","🐬","🐳","🐋","🦈","🐊","🐅","🐆","🦓","🐘","🦒","🐪","🐫","🦘","🐃","🐂","🐄","🐎","🐖","🐏","🐑","🐐","🦌","🐕","🐩","🐈","🐓","🦃","🦚","🦜","🦢","🕊️","🐇","🐿️","🦔","🌵","🎄","🌲","🌳","🌴","🌱","🌿","☘️","🍀","🍃","🍂","🍁","🍄","🌾","💐","🌷","🌹","🥀","🌺","🌸","🌼","🌻","🌞","🌝","🌛","🌜","🌚","🌕","🌙","🌎","⭐","🌟","✨","⚡","🔥","🌈","☀️","⛅","☁️","🌧️","⛈️","❄️","☃️","⛄","💧","💦","🌊"]},{"k":"food","ic":"🍔","n":"食物与饮料","e":["🍏","🍎","🍐","🍊","🍋","🍌","🍉","🍇","🍓","🫐","🍈","🍒","🍑","🥭","🍍","🥥","🥝","🍅","🍆","🥑","🥦","🥬","🥒","🌶️","🌽","🥕","🧄","🧅","🥔","🍠","🥐","🥯","🍞","🥖","🧀","🥚","🍳","🥞","🧇","🥓","🥩","🍗","🍖","🌭","🍔","🍟","🍕","🥪","🌮","🌯","🥗","🍝","🍜","🍲","🍛","🍣","🍱","🥟","🍤","🍙","🍚","🍘","🍥","🥠","🥮","🍢","🍡","🍧","🍨","🍦","🥧","🧁","🍰","🎂","🍮","🍭","🍬","🍫","🍿","🍩","🍪","🌰","🥜","🍯","🥛","🍼","☕","🍵","🧃","🥤","🧋","🍶","🍺","🍻","🥂","🍷","🥃","🍸","🍹","🧉","🍾","🥢","🍽️"]},{"k":"activity","ic":"⚽","n":"活动","e":["⚽","🏀","🏈","⚾","🎾","🏐","🏉","🎱","🏓","🏸","🏒","🥊","🥋","⛳","🏹","🎣","🤿","🛹","⛸️","🎿","🏂","🏋️","🤸","⛹️","🤺","🏊","🚴","🧗","🏆","🥇","🥈","🥉","🏅","🎖️","🎫","🎟️","🎪","🎭","🎨","🎬","🎤","🎧","🎼","🎹","🥁","🎷","🎺","🎸","🎻","🎲","♟️","🎯","🎳","🎮","🧩"]},{"k":"travel","ic":"🚗","n":"旅行与地点","e":["🚗","🚕","🚙","🚌","🏎️","🚓","🚑","🚒","🚐","🚚","🚲","🛵","🏍️","🚨","🚍","🚘","🚖","🚡","🚠","🚃","🚄","🚅","🚈","🚂","🚆","🚇","✈️","🛫","🛬","🚀","🛸","🚁","⛵","🚤","🛳️","🚢","⚓","🗺️","🗽","🗼","🏰","🏯","🏟️","🎡","🎢","🎠","⛲","🏖️","🏝️","🏜️","🌋","⛰️","🏔️","🗻","🏕️","🏠","🏡","🏢","🏬","🏥","🏦","🏨","🏪","🏫","💒","🏛️","⛩️","🌅","🌄","🌠","🎇","🎆","🌇","🌆","🏙️","🌃","🌌","🌉"]},{"k":"object","ic":"💡","n":"物品","e":["⌚","📱","💻","⌨️","🖥️","🖨️","🖱️","💾","📷","📸","📹","🎥","📞","☎️","📺","📻","⏰","⏳","💡","🔦","🕯️","💸","💵","💴","💰","💳","💎","🔧","🔨","🛠️","⚙️","🔮","💈","💊","🌡️","🧹","🧺","🧻","🛁","🔑","🚪","🛋️","🛏️","🧸","🎁","🎈","🎏","🎀","🎊","🎉","🎎","🏮","🧧","✉️","📩","📦","📮","📝","✏️","📌","📍","✂️","📚","📖","🔖","🔗","📎"]},{"k":"symbol","ic":"❤️","n":"符号","e":["❤️","🧡","💛","💚","💙","💜","🖤","🤍","🤎","💔","❣️","💕","💞","💓","💗","💖","💘","💝","💟","☯️","🆗","🆕","🆒","🆓","🆙","💯","💢","💥","💫","💨","💬","🗨️","🗯️","💭","💤","✅","☑️","✔️","❌","❎","➕","➖","➗","✖️","❓","❔","❕","❗","‼️","⁉️","⭕","🔴","🟠","🟡","🟢","🔵","🟣","⚫","⚪","🟤","🔺","🔻","🔸","🔹","🔶","🔷","💠","🔘","🎵","🎶","〽️","⚠️","🚫","⛔","📵","♻️","🔝","🔜","🆚","🉑","🈶","🈚","🈸","🈺","🅰️","🅱️","🆎","🆑","🅾️","🆘"]}];
function ekbRecent(){var r=null;try{r=JSON.parse(localStorage.getItem('navcsm-emo-recent')||'null');}catch(e){}return (r&&r.length?r:EMOJIS).slice(0,30);}
function ekbBtn(e){return '<button type="button" class="emo" data-e="'+e+'" aria-label="插入 '+e+'">'+e+'</button>';}
function emojiBarHtml(target){
  var rec=ekbRecent();
  var secs='<div class="ekb-sec" data-k="recent"><div class="ekb-lab">常用</div><div class="ekb-g">'+rec.map(ekbBtn).join('')+'</div></div>'
    +EKB.map(function(c){return '<div class="ekb-sec" data-k="'+c.k+'"><div class="ekb-lab">'+c.n+'</div><div class="ekb-g">'+c.e.map(ekbBtn).join('')+'</div></div>';}).join('');
  var tabs='<button type="button" class="ekb-tab on" data-k="recent" aria-label="常用">🕘</button>'
    +EKB.map(function(c){return '<button type="button" class="ekb-tab" data-k="'+c.k+'" aria-label="'+c.n+'">'+c.ic+'</button>';}).join('')
    +'<button type="button" class="ekb-del" aria-label="删除">⌫</button>';
  return '<div class="ekw" data-t="'+target+'"><div class="ekb-quick">'+rec.slice(0,7).map(ekbBtn).join('')
    +'<button type="button" class="ekb-more" aria-expanded="false">😊 <span>更多表情 More emoji</span></button></div>'
    +'<div class="ekb" hidden><div class="ekb-scroll">'+secs+'</div><div class="ekb-tabs">'+tabs+'</div></div></div>';
}
function ekbPos(el){if(document.activeElement===el&&el.selectionStart!=null)return [el.selectionStart,el.selectionEnd];var p=el._ekpos;if(p==null||p>el.value.length)p=el.value.length;return [p,p];}
['input','keyup','click','select','focus','blur'].forEach(function(ev){document.addEventListener(ev,function(e){var el=e.target;if(el&&(el.tagName==='TEXTAREA'||el.tagName==='INPUT')&&el.selectionStart!=null)el._ekpos=el.selectionEnd;},true);});
function ekbTargetEl(t){return t==='post'?document.getElementById(postFocus||'pf-make'):document.getElementById(t);}
function ekbInsert(t,e){
  var el=ekbTargetEl(t);if(!el)return;
  var ab=ekbPos(el),a=ab[0],b=ab[1];
  el.value=el.value.slice(0,a)+e+el.value.slice(b);el._ekpos=a+e.length;try{el.selectionStart=el.selectionEnd=a+e.length;}catch(_){}
  ekbAfter(t,el);
  var r=ekbRecent().filter(function(x){return x!==e;});r.unshift(e);try{localStorage.setItem('navcsm-emo-recent',JSON.stringify(r.slice(0,30)));}catch(_){}
}
function ekbDelete(t){
  var el=ekbTargetEl(t);if(!el)return;var ab=ekbPos(el),a=ab[0],b=ab[1];
  if(a!==b){el.value=el.value.slice(0,a)+el.value.slice(b);}
  else{var before=el.value.slice(0,a),parts;
    try{parts=Array.from(new Intl.Segmenter('zh',{granularity:'grapheme'}).segment(before),function(x){return x.segment;});}catch(_){parts=Array.from(before);}
    parts.pop();var nb=parts.join('');el.value=nb+el.value.slice(a);a=nb.length;}
  el._ekpos=a;try{el.selectionStart=el.selectionEnd=a;}catch(_){}ekbAfter(t,el);
}
function ekbAfter(t,el){if(el.id==='comment-input'){S.comment=el.value;save();}if(t==='post'&&typeof postInput==='function')postInput();}
document.addEventListener('mousedown',function(e){if(e.target.closest&&e.target.closest('.ekw button'))e.preventDefault();},true);
document.addEventListener('click',function(e){
  var w=e.target.closest&&e.target.closest('.ekw');if(!w)return;var t=w.getAttribute('data-t');
  var b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('emo')){ekbInsert(t,b.getAttribute('data-e'));return;}
  if(b.classList.contains('ekb-more')){var k=w.querySelector('.ekb'),open=k.hidden;k.hidden=!open;b.setAttribute('aria-expanded',String(open));
    b.querySelector('span').textContent=open?'收起 Less':'更多表情 More emoji';
    if(open){try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();}catch(_){}
      var sc=k.querySelector('.ekb-scroll');sc.onscroll=function(){ekbSync(w);};}
    return;}
  if(b.classList.contains('ekb-tab')){var sec=w.querySelector('.ekb-sec[data-k="'+b.getAttribute('data-k')+'"]');var sc2=w.querySelector('.ekb-scroll');if(sec)sc2.scrollTo({left:sec.offsetLeft-sc2.offsetLeft,behavior:'smooth'});return;}
  if(b.classList.contains('ekb-del')){ekbDelete(t);return;}
});
function ekbSync(w){var sc=w.querySelector('.ekb-scroll'),x=sc.scrollLeft+20,cur='recent';
  w.querySelectorAll('.ekb-sec').forEach(function(s){if(s.offsetLeft-sc.offsetLeft<=x)cur=s.getAttribute('data-k');});
  w.querySelectorAll('.ekb-tab').forEach(function(tb){tb.classList.toggle('on',tb.getAttribute('data-k')===cur);});}
function insertEmoji(id,e){
  var t=document.getElementById(id);if(!t)return;
  var a=t.selectionStart!=null?t.selectionStart:t.value.length,b=t.selectionEnd!=null?t.selectionEnd:t.value.length;
  t.value=t.value.slice(0,a)+e+t.value.slice(b);t.focus();t.selectionStart=t.selectionEnd=a+e.length;
  if(id==='comment-input'){S.comment=t.value;save();}
}
function pickCommentImg(input){
  var f=input.files&&input.files[0];if(!f)return;
  var rd=new FileReader();
  rd.onload=function(){
    var img=new Image();
    img.onload=function(){
      var M=640,w=img.width,h=img.height,k=Math.min(1,M/Math.max(w,h));
      var c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      S.commentImg=c.toDataURL('image/jpeg',0.82);save();renderCommentImg();
      document.getElementById('comment-err').classList.remove('on');
    };
    img.src=rd.result;
  };
  rd.readAsDataURL(f);input.value='';
}
function removeCommentImg(){S.commentImg='';save();renderCommentImg();}
function renderCommentImg(){
  var el=document.getElementById('comment-img-preview');if(!el)return;
  el.innerHTML=S.commentImg?'<div class="img-thumb"><img src="'+S.commentImg+'" alt="你的评论图片 Your comment image"><button type="button" class="img-x" aria-label="删除图片 Remove image" onclick="removeCommentImg()">×</button></div>':'';
}
function hasEmoji(t){try{return /\p{Extended_Pictographic}/u.test(t);}catch(e){return false;}}

// ── SUBMIT TO THE TEACHER VIA A SURVEY (问卷星 / Google Forms / Qualtrics / Microsoft Forms…) ──
// Put the survey link here, or open the site with ?survey=<link>.
// Only the teacher can see the responses — students never see each other's comments.
var SURVEY_URL='https://forms.cloud.microsoft/r/fAznXb6DEc';
// Microsoft Forms pre-filled link: the site fills in the student's answers automatically.
// Question IDs come from the form's "Get pre-filled URL" link.
var SURVEY_PREFILL={
  base:'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=NlYJ61IQlUiVKx_53x0RIXR39e1RwQVPvPx3i4MEO6hUM0E4TExZNktQN05UUk9NV0dPR0c2TFNFWC4u',
  name:'r40f4283ded33491a96ecc6bb0bac6feb',     // Q1 姓名
  comment:'r2065e1c8aeb3422ab9dcb7b43f84cef4',  // Q2 我的评论
  choice:'r27773b9a29984e8eb9e0da8d940ce3bb',   // Q3 回复的是哪一条（单选）
  reply:'r9606f9100ce74e1a9f16f6ab1258323a',    // Q4 我的回复
  // exact option text in the form, wrapped in quotes; add the other two when known
  choices:{young:'"为啥染了黑头发显得更年轻了呢？How come dyeing his hair black makes him look younger?"',musk:'"变成马斯克了哥。Bro, you turned into Musk."',feixiang:'"铁蛋还是黑头发显得你高级，有点像费翔。Tyler, black hair really makes you look classy — you look a bit like Fei Xiang. (Fei Xiang is a well-known Chinese-American singer)"'}
};
function surveyLink(){
  if(!SURVEY_PREFILL||!SURVEY_PREFILL.base)return SURVEY_URL;
  var P=SURVEY_PREFILL,q=[];
  var add=function(k,v){if(k&&v)q.push(k+'='+encodeURIComponent(v));};
  add(P.name,S.name);
  add(P.comment,S.comment||(S.commentImg?'（只有图片，图片见上传题）':''));
  if(S.reply&&S.replyTo){add(P.choice,P.choices[S.replyTo]);add(P.reply,S.reply);}
  return P.base+(q.length?'&'+q.join('&'):'');
}
(function(){var m=location.search.match(/[?&](?:survey|doc)=([^&]+)/);if(m){try{SURVEY_URL=decodeURIComponent(m[1]);}catch(e){}}})();
function flashBtn(btn,txt){var o=btn.getAttribute('data-label')||btn.textContent;btn.setAttribute('data-label',o);btn.textContent=txt;setTimeout(function(){btn.textContent=o;},2000);}
function fallbackCopy(text){var t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}t.remove();return ok;}
function copyText(text,btn){
  var done=function(){flashBtn(btn,'已复制 ✓');};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,function(){if(fallbackCopy(text))done();else flashBtn(btn,'请手动复制');});
  else if(fallbackCopy(text))done();else flashBtn(btn,'请手动复制');
}
function submitFields(){
  var f=[];
  f.push({k:'name',cn:'姓名',en:'Name',v:S.name||''});
  f.push({k:'comment',cn:'我的评论',en:'My comment',v:S.comment||(S.commentImg?'（只有图片）':'')});
  // the reply always carries the comment it answers, so the teacher sees the context in one answer
  if(S.reply&&S.replyTo){var rc=rcById(S.replyTo);f.push({k:'replyto',cn:'我回复的评论（在问卷的选择题里选这一条）',en:'The comment I replied to (choose this one in the multiple-choice question of the form)',v:rc.cn,pick:true});f.push({k:'reply',cn:'我的回复（含原评论）',en:'My reply (including the original comment)',v:'【原评论】'+rc.who+'：'+rc.cn+'\n【我的回复】'+S.reply});}
  return f;
}
function copyField(k,btn){var f=submitFields().filter(function(x){return x.k===k;})[0];if(f)copyText(f.v,btn);}
function copyAll(btn){copyText(submitFields().map(function(x){return x.cn+' '+x.en+'：'+x.v;}).join('\n'),btn);}
function renderSubmit(){
  var el=document.getElementById('submit-box');if(!el)return;
  var h='<div class="dim-h"><span class="dim-num">✉</span><div><div class="dim-title">提交给老师 <span class="dim-en">Submit to your teacher</span></div>'
    +'<div class="dim-sub" data-en="Submit your comment with the form; only the teacher can see it. Copy each item below into the matching question.">用问卷提交评论，只有老师看得到。把下面每一项复制到对应的题目。</div></div></div>';
  if(!S.comment&&!S.commentImg){el.innerHTML=h+'<div class="f-empty">先写好评论再提交。 Write your comment first.</div>';return;}
  h+='<label class="f-who" for="submit-name">你的名字 Your name</label><input class="name-input" id="submit-name" style="margin:4px 0 10px" value="'+escAttr(S.name||'')+'" placeholder="写上你的名字 / Your name" oninput="S.name=this.value;save();updateSubmitPreview()"/>'
    +'<div id="submit-fields"></div>'
    +'<div class="submit-steps">'
    +(SURVEY_URL?'<a class="pbtn doc-link" id="survey-link" href="'+escAttr(surveyLink())+'" target="_blank" rel="noopener">打开问卷（已自动填好）Open the survey — pre-filled</a>'
      +'<div class="rich-tip" style="margin:0" data-en="The answers are already filled in. Check them, upload a picture if you have one, then submit. If something is missing, use “复制” (Copy) above.">答案已经填好了。检查一下，有图就上传，然后提交。缺了哪项，就用上面的“复制”。</div>'
      :'<div class="f-empty">老师还没有设置问卷链接。 The teacher has not added the survey link yet.</div>')
    +'</div>';
  el.innerHTML=h;updateSubmitPreview();
}
function updateSubmitPreview(){
  var sl=document.getElementById('survey-link');if(sl)sl.href=surveyLink();
  var el=document.getElementById('submit-fields');if(!el)return;
  el.innerHTML=submitFields().map(function(f){
    return '<div class="sf-row"><div class="sf-body"><div class="f-who">'+f.cn+' <span class="dim-en">'+f.en+'</span></div><div class="sf-val" style="white-space:pre-line">'+(f.v?esc(f.v):'<span class="f-empty">（空）</span>')+'</div></div>'
      +(f.pick?'<span class="sf-pick">选这条</span>':'<button type="button" class="sf-copy" onclick="copyField(\''+f.k+'\',this)">复制</button>')+'</div>';
  }).join('')
  +(S.commentImg?'<div class="sf-row"><div class="sf-body"><div class="f-who">评论图片 <span class="dim-en">Comment image</span> · 在问卷的“上传图片”题里上传</div><img class="f-img" src="'+S.commentImg+'" alt="评论图片"></div>'
    +'<a class="sf-copy" download="my-comment-image.jpg" href="'+S.commentImg+'">下载</a></div>':'');
}

// ── COMMENT CRITERIA ──────────────────────────────────────────
var commentCriteria=[
  {id:'target',text:'回应了视频里一个具体的地方（哪个阶段、哪个画面）',en:'It responds to one specific part of the video (a stage or a moment)'},
  {id:'new',text:'说了新东西（比如一个新的比较、一个问题），不只是附和',en:'It adds something new (a fresh comparison or a question), not just agreement'},
  {id:'tone',text:'用表情包或语气词表明语气（比如「哈哈」、笑哭表情）',en:'It shows its tone with a sticker, emoji or particle (e.g. 哈哈, a laughing emoji)'},
  {id:'address',text:'称呼合适，听起来像网友随口说的（比如铁蛋、蛋哥、哥）',en:'Terms of address fit, and it sounds like a real user (e.g. 铁蛋, 蛋哥, 哥)'},
  {id:'warm',text:'语气友好，不会让博主不舒服',en:'The tone is friendly and would not make the creator uncomfortable'}
];

// ── RULE-BASED LANGUAGE CHECK ─────────────────────────────────
// Catches common learner issues only; not a full grammar checker.
var OK_LATIN=['tyler','ok','app','vlog','diy','up','ps','yyds','emo','cp'];
var GRAMMAR_RULES=[
  {re:/(说|写|画|长|做|变|唱|讲|打扮|化|染|演|拍|剪|笑|学|玩|跳|吃|穿)的(很|太|真|好|特别|非常|挺|不错|有点|真的)/g,
   cn:'「{m}」：动词后面说明程度时用「得」，不用「的」。比如「说得很好」「画得不错」。',
   en:'When describing the degree after a verb, use 得, not 的. For example 说得很好, 画得不错.'},
  {re:/(很|非常|太|特别|挺|超|十分)(很|非常|太|特别|挺|超|十分)/g,
   cn:'「{m}」：两个程度副词连在一起了，用一个就够了。',
   en:'Two degree adverbs are together; one is enough.'},
  {re:/(?:^|[^真可就还总也倒硬])是(?:很|非常|特别|挺|超)/g,clean:function(m){return m.slice(m.indexOf('是'));},
   cn:'「{m}」：形容词前面一般不加「是」。说「他很帅」，不说「他是很帅」。',
   en:'Usually don\u0027t put 是 before an adjective. Say 他很帅, not 他是很帅.'},
  {re:/(我|你|他|她|我们|大家)(很|非常|太)(喜欢|爱|想)(很|非常|太)/g,
   cn:'「{m}」：程度副词的位置重复了，检查一下句子结构。',
   en:'The degree adverb is repeated; check the sentence structure.'},
  {re:/[\u4e00-\u9fff]?[\u4e00-\u5f96\u5f98-\u9fff](很|非常|特别|挺|十分)(?=[，,。.！!？?~～\s]|$)/g,
   cn:'「{m}」：「很、非常、特别」这类词要放在动词或形容词<strong>前面</strong>。说「我很喜欢」，不说「我喜欢很」。',
   en:'Words like 很, 非常, 特别 go BEFORE the verb or adjective. Say 我很喜欢, not 我喜欢很.'},
  {re:/(太|很|真|非常|特别|好)(好|棒|帅|溜|厉害|好看|漂亮|地道|流利|可爱|年轻|高级|有意思)了?(中文|汉语|普通话|头发|发型|造型|眼睛|眉毛|家人|一家人|孩子|老公|视频|实验)/g,
   cn:'「{m}」：说的对象要放在<strong>前面</strong>。说「中文太好了」「造型很好看」，不说「太好了中文」。',
   en:'Put the thing you are talking about FIRST. Say 中文太好了 or 造型很好看, not 太好了中文.'},
  {re:/(一个|一位|这个|那个)(人们|们)/g,
   cn:'「{m}」：「们」表示复数，前面不用「一个」「这个」。',
   en:'们 shows plural, so don\u0027t put 一个 or 这个 before it.'}
];
var TIP_RULES=[
  {re:/太([\u4e00-\u9fff0-9]{1,4}?)(?=[，,。.！!？?~～\s]|$)/g,
   test:function(m){return m.indexOf('了')<0&&!/[啦吧呀啊]$/.test(m);},
   cn:'「{m}」：口语里「太……了」常常一起用，比如「太好看了」「太可以了」。',
   en:'In spoken Chinese, 太……了 are often used together, for example 太好看了, 太可以了.'}
];
var ORAL_MARKERS=['哈哈','哇','啊','呀','吧','呢','啦','嘛','绝了','笑死','救命','真的','太可以了','太6了','好家伙','谁懂','属于是','家人们','姐妹们','宝子'];
function langCheck(t,opts){
  var minHan=(opts&&opts.minHan)||5;var noun=(opts&&opts.noun)||'评论';
  var out=[];
  var han=(t.match(/[\u4e00-\u9fff]/g)||[]).length;
  var NAME_TYPOS=['tyle','tylor','tyller','tayler','tailer','tiler','tylar','tylr','tyer'];
  var nameTypos=(t.match(/[A-Za-z]+/g)||[]).filter(function(w){return NAME_TYPOS.indexOf(w.toLowerCase())>=0;});
  var latin=(t.match(/[A-Za-z]+/g)||[]).filter(function(w,i,a){return OK_LATIN.indexOf(w.toLowerCase())<0&&NAME_TYPOS.indexOf(w.toLowerCase())<0&&a.indexOf(w)===i;});
  if(nameTypos.length)out.push({lv:'warn',cn:'「'+nameTypos[0]+'」：名字拼错了？应该是 Tyler，也可以用他的中文名「铁蛋」。',en:'“'+nameTypos[0]+'”: is the name misspelled? It should be Tyler — or use his Chinese name 铁蛋.'});
  // 1 Chinese
  if(han===0)out.push({lv:'warn',cn:'评论里没有汉字，请用中文写。',en:'There are no Chinese characters in the comment. Please write in Chinese.'});
  else out.push({lv:'ok',cn:'用中文写作。',en:'Written in Chinese.'});
  // 2 English words
  if(latin.length)out.push({lv:'warn',cn:'评论里有英文单词：'+latin.join('、')+'。试试用中文表达。',en:'Your comment contains English words: '+latin.join(', ')+'. Try saying them in Chinese.'});
  // 3 length
  if(han>0&&han<minHan)out.push({lv:'warn',cn:noun+'有点短（'+han+' 个汉字）。可以再加一两句，说得更具体一点。',en:'Your comment is quite short ('+han+' characters). Add a sentence about what exactly you liked.'});
  else if(han>(noun==='评论'?100:600))out.push({lv:'tip',cn:noun+'比较长（'+han+' 个汉字）。'+(noun==='评论'?'小红书评论通常比较短，可以挑最想说的一两句。':''),en:'Your comment is long ('+han+' characters). Xiaohongshu comments are usually short — pick the one or two things you most want to say.'});
  else if(han>0)out.push({lv:'ok',cn:'长度合适（'+han+' 个汉字）。',en:'Good length ('+han+' characters).'});
  // 4 grammar
  var gHits=0;
  GRAMMAR_RULES.forEach(function(r){(t.match(r.re)||[]).forEach(function(m){if(r.clean)m=r.clean(m);gHits++;out.push({lv:'warn',cn:r.cn.replace(/<\/?strong>/g,'').replace('{m}',m),en:r.en});});});
  TIP_RULES.forEach(function(r){(t.match(r.re)||[]).forEach(function(m){if(r.test(m)){out.push({lv:'tip',cn:r.cn.replace('{m}',m),en:r.en});}});});
  if(han>0&&!gHits)out.push({lv:'ok',cn:'没有发现常见的语法问题（自动检查不能发现所有错误）。',en:'No common grammar problems found (the automatic check can\u0027t find every error).'});
  // 5 punctuation
  if(/[\u4e00-\u9fff][,.?!;:]|[,.?!;:][\u4e00-\u9fff]/.test(t))
    out.push({lv:'tip',cn:'中文句子里一般用全角标点：，。？！',en:'Chinese sentences normally use full-width punctuation: ，。？！'});
  // 6 highlight: casual / online expressions
  if(hasEmoji(t))out.push({lv:'good',cn:'亮点：用了表情，语气更生动。',en:'Highlight: you used emoji, so the tone is livelier.'});
  var used=ORAL_MARKERS.filter(function(w){return t.indexOf(w)>=0;});
  if(used.length)out.push({lv:'good',cn:'亮点：用了口语表达「'+used.slice(0,4).join('」「')+'」，读起来像真实的评论。',en:'Nice: you used casual expressions ('+used.slice(0,4).join(', ')+'), which makes it read like a real comment.'});
  return out;
}
var LV_MARK={ok:'✓',good:'★',warn:'!',tip:'i'};
function renderLangCheck(res){
  document.getElementById('lang-check').innerHTML=res.map(function(r){
    return '<div class="lc-item lc-'+r.lv+'"><span class="lc-mark" aria-hidden="true">'+LV_MARK[r.lv]+'</span>'
      +'<div class="lc-body" data-en="'+escAttr(r.en)+'">'+esc(r.cn)+'</div></div>';
  }).join('');
}

// ── HUB ──────────────────────────────────────────────────────
var PATH=[
  {lv:0,t:'Lesson 1 · 语言基础',en:'Language basics',tasks:[
    {k:'watch',n:'看视频',en:'Watch',ic:'play',done:function(){return !!S.videoSeen;},go:function(){goWatch();}},
    {k:'script',n:'边读边学',en:'Read & learn',ic:'book',done:function(){return !!S.scriptSeen;},go:function(){goScript();}},
    {k:'cards',n:'单词练习',en:'Word practice',ic:'cards',done:function(){return !!(S.cardsDone||(COURSE===1?S.prRounds:S.cardRound));},go:function(){prDeck=COURSE===1?'tyler':'core'+COURSE;S.book=prDeck;goCards();}},
    {k:'games',n:'词汇游戏',en:'Word games',ic:'tiles',done:function(){return !!S.gamesDone;},go:function(){goGames();}}]},
  {lv:1,t:'Lesson 2 · 理解',en:'Understand',tasks:[
    {k:'quiz',n:'理解题',en:'Comprehension',ic:'question',needVideo:1,done:function(){return quizAllAnswered();},go:function(){tJump('quiz');}},
    {k:'stage',n:'视频结构',en:'Video structure',ic:'steps',needVideo:1,done:function(){return stagingDone();},go:function(){tJump('staging');}},
  {k:'modes',n:'它是怎么出现的',en:'How does it appear?',ic:'film',needVideo:1,done:function(){return modesDone();},go:function(){tJump('modes');}},
    {k:'choices',n:'看博主的选择',en:'The creator’s choices',ic:'search',needVideo:1,done:function(){return ccDone();},go:function(){tJump('choices');}}]},
  {lv:3,t:'Lesson 3 · 看评论',en:'Read comments',desc:['先选择同一主题的评论，再分析哪条评论最火、为什么','First group comments by topic, then identify the most popular comment and explain why'],tasks:[
    {k:'read',n:'选择同一主题的评论',en:'Select comments on the same topic',ic:'bubbles',done:function(){return !!(S.dmDone&&S.dmDone[0]&&S.dmDone[1]&&S.dmDone[2]);},go:function(){var d=S.dmDone||[];for(var i=0;i<3;i++){if(!d[i]){tJump('dm'+i);return;}}tJump('dm0');}},
    {k:'likes',n:'看这条评论为什么最火',en:'Why is this comment the most popular?',ic:'search',done:function(){return !!S.likeGuess;},go:function(){tJump('likes');}}]},
];
var UNIT_LV={lv:2,unit:1,t:'单元任务 · 发帖和评论',en:'Unit project: post & comment',tasks:[
    {k:'cmp',n:'比较三个视频',en:'Compare the three videos',ic:'search',done:function(){return cmpDone();},go:function(){tJump('cmp');}},
    {k:'anat',n:'认识视频笔记',en:'Anatomy of a note',ic:'search',done:function(){return !!S.postIntroSeen;},go:function(){tJump('postintro');}},
    {k:'plan',n:'规划我的挑战',en:'Plan my challenge',ic:'steps',done:function(){return planDone();},go:function(){tJump('plan');}},
    {k:'post',n:'发一条笔记',en:'Write & share',ic:'pen',done:function(){return !!S.postDone;},go:function(){tJump('post');}},
    {k:'write',n:'写评论、回复',en:'Comment & reply',ic:'reply',done:function(){return !!(S.formDone||(S.commentChecked&&S.reply));},go:function(){tJump('write');if(false)tJump('reply');}},
    {k:'peer',n:'给同学评论',en:'Classmates',ic:'people',done:function(){return !!S.peerDone;},go:function(){tJump('peer');}},
    {k:'aud',n:'对照观众',en:'Audience check',ic:'bubbles',done:function(){return audDone();},go:function(){tJump('aud');}}]};
var UNIT_MODE=false,SOON_L3={lv:3,soon:1,t:'Lesson 3 · 看评论',en:'Read comments',desc:['这条视频的评论练习即将推出','Comment practice for this video is coming soon'],tasks:[]};
function coursePath(n){return n===1?PATH_FULL.slice():PATH_FULL.slice(0,2).concat([SOON_L3]);}
function enterUnit(){if(UNIT_MODE)return;if(COURSE!==1)switchCourse(1);UNIT_MODE=true;PATH=[UNIT_LV];pathDoneSnapshot=null;}
function exitUnit(){if(!UNIT_MODE)return;UNIT_MODE=false;PATH=coursePath(COURSE);pathDoneSnapshot=null;}
var UNIT_SCR={'s-cmp':1,'s-postintro':1,'s-plan':1,'s-post':1,'s-write':1,'s-reply':1,'s-peer':1,'s-write-summary':1,'s-aud':1};
function openUnitProject(){enterUnit();renderHub();show('s-hub');}
function unitProgress(){var d=0;UNIT_LV.tasks.forEach(function(t){if(t.done())d++;});return [d,UNIT_LV.tasks.length];}
var pathDoneSnapshot=null,pathCuePending=null,pathCueTimer=null;
function pathRewardDog(level){return ['dog-20.webp','dog-14.webp','dog-18.webp','dog-16.webp'][level]||'dog-16.webp';}
function pathCueData(level,task){
  var next=pathCurrent(),crossed=!next||next[0]>level;
  if(!next)return {cn:'太棒了，整个单元都完成了！',en:'Amazing, you finished the whole unit!',dog:pathRewardDog(level)};
  var nxt=PATH[next[0]].tasks[next[1]];
  return {cn:(crossed?'这一课完成了！':'完成「'+task.n+'」！')+' 下一步：'+nxt.n,
    en:(crossed?'Lesson complete!':'Finished “'+task.en+'”.')+' Next: '+nxt.en,
    dog:crossed?pathRewardDog(level):null};
}
function showPathCue(){
  if(!pathCuePending)return;
  var el=document.getElementById('path-feedback');if(!el)return;
  var cue=pathCuePending;pathCuePending=null;
  el.innerHTML=(cue.dog?'<img class="path-reward-dog" src="./dog-variants/'+cue.dog+'" alt="">':'')
    +'<span><b>'+esc(cue.cn)+'</b><small>'+esc(cue.en)+'</small></span>';
  el.hidden=false;el.classList.remove('in');void el.offsetWidth;el.classList.add('in');
  clearTimeout(pathCueTimer);pathCueTimer=setTimeout(function(){el.classList.remove('in');el.hidden=true;},6200);
}
// All tasks can be opened for preview; completion is tracked independently.
function pathTaskOpen(lv,t){if(lv.unit&&!unitReady())return false;return true;}
function pathCurrent(){for(var a=0;a<PATH.length;a++)for(var b=0;b<PATH[a].tasks.length;b++){var t=PATH[a].tasks[b];if(!t.done()&&pathTaskOpen(PATH[a],t))return [a,b];}return null;}

// ── Line icons in the site's own style (Suzhou garden window, seal, brush, cloud) ──
var ICO={
 brush:'<path d="M19.5 3.5 11 13"/><path d="M11 13c-1.6-.6-3.6.2-4.3 2.1-.5 1.4-.9 2.8-2.7 3.9 2.9.9 6.2.1 7.6-1.9.8-1.2.6-2.9-.6-4.1z"/>',
 window:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="12" r="6"/><path d="M12 6v12M6 12h12"/>',
 seal:'<rect x="8.5" y="3" width="7" height="8" rx="2.5"/><path d="M5 13.5h14v5H5z"/><path d="M4 21h16"/>',
 cloud:'<path d="M6 5h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6l-4 3v-3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z"/><path d="M9 12.2a1.8 1.8 0 1 1 3 1.3 1.2 1.2 0 1 0 2.2-.9"/>',
 play:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.2v5.6l4.8-2.8z"/>',
 book:'<path d="M3 5h6a3 3 0 0 1 3 3v11a2.5 2.5 0 0 0-2.5-2.5H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v11a2.5 2.5 0 0 1 2.5-2.5H21z"/>',
 cards:'<rect x="3.5" y="7.5" width="12" height="13" rx="2"/><path d="M8 4.5h10.5a2 2 0 0 1 2 2V17"/>',
 tiles:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="3.5"/>',
 question:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.7"/><path d="M12 16.6v.4"/>',
 steps:'<path d="M3 19h5v-4.5h5V10h5V5.5h3"/><path d="M3 19h18"/>',
 film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7.5 5v14M16.5 5v14M3 9.5h4.5M3 14.5h4.5M16.5 9.5H21M16.5 14.5H21"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
 pen:'<path d="M15 4.5 19.5 9 9 19.5H4.5V15z"/><path d="m13 6.5 4.5 4.5"/>',
 bubbles:'<path d="M4 4.5h10a2 2 0 0 1 2 2V12a2 2 0 0 1-2 2H9l-3 2.5V14H4a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z"/><path d="M18.5 9H20a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2.5L16 18h-3a2 2 0 0 1-2-1.5"/>',
 reply:'<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="m10 8.5-2.5 2.5 2.5 2.5"/><path d="M7.5 11H15"/>',
 people:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M15.8 14.2c2.8.2 5.2 2.4 5.2 5.3"/>',
 mail:'<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
 flag:'<path d="M5 21V4"/><path d="M5 4.5h12l-2.5 4 2.5 4H5"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 sad:'<circle cx="12" cy="12" r="9"/><path d="M8.5 16.5c1.8-2 5.2-2 7 0"/><path d="M9 9.5v.5M15 9.5v.5"/>',
 meh:'<circle cx="12" cy="12" r="9"/><path d="M8.5 15h7"/><path d="M9 9.5v.5M15 9.5v.5"/>',
 happy:'<circle cx="12" cy="12" r="9"/><path d="M8.5 13.5c1.8 2.2 5.2 2.2 7 0"/><path d="M9 9.5v.5M15 9.5v.5"/>'};
function ico(n,sz,sw){return '<svg class="ico" width="'+(sz||20)+'" height="'+(sz||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICO[n]||'')+'</svg>';}
var LV_STY=[{e:'brush',c:'#9F5E25',bg:'#F8ECE1'},{e:'window',c:'#3F666C',bg:'#E8F0F1'},{e:'seal',c:'#CA5C31',bg:'#F6EFEA'},{e:'cloud',c:'#436139',bg:'#E7EFE4'}];
try{setTimeout(function(){loadContent();appBadge();},300);}catch(e){}
function setLvBadge(n){var l=['语言基础 Basics','理解 Understand','发帖 Post','评论 Comment'];var b=document.getElementById('lvbadge');if(b)b.textContent=l[n]||'';}
var HUB_OPEN={};
function hubToggle(a){HUB_OPEN[a]=!hubIsOpen(a);renderHub();}
function hubIsOpen(a){if(UNIT_MODE)return true;if(HUB_OPEN[a]!=null)return HUB_OPEN[a];if(window.matchMedia&&window.matchMedia('(min-width:800px)').matches)return true;var c=pathCurrent();return c?c[0]===a:a===0;}
function renderHub(){
  var cur=pathCurrent(),h='<div class="lv-list">',done=0,total=0,newlyDone=null;
  var doneNow=PATH.map(function(lv){return lv.tasks.map(function(t){return !!t.done();});});
  if(pathDoneSnapshot){for(var pa=0;pa<doneNow.length;pa++)for(var pb=0;pb<doneNow[pa].length;pb++)if(doneNow[pa][pb]&&!(pathDoneSnapshot[pa]&&pathDoneSnapshot[pa][pb]))newlyDone=[pa,pb];}
  pathDoneSnapshot=doneNow;
  PATH.forEach(function(lv,a){
    var st=UNIT_MODE?LV_STY[3]:(LV_STY[a]||LV_STY[0]),ld=0,th='';
    if(lv.tasks.length<=1&&!lv.unit){var t1=lv.tasks[0],d1=t1&&t1.done(),o1=t1&&pathTaskOpen(lv,t1),c1=cur&&cur[0]===a;if(t1){total++;if(d1)done++;}
      h+='<div class="lv-card lv-one'+(c1?' cur':'')+(d1?' all':'')+(lv.soon?' soon':'')+'" style="--c:'+st.c+';--bg:'+st.bg+'">'
        +'<button type="button" class="lv-hd" data-path="'+a+'-0" '+(t1?'onclick="pathGo('+a+',0)"':'onclick="toast(\'即将推出，敬请期待。\',\'Coming soon.\')"')+'><span class="lv-emo">'+ico(st.e,24,1.7)+'</span><span class="lv-tt"><small>LESSON '+(a+1)+'</small><b>'+lv.t.split(' · ')[1]+'<i class="dim-en"> '+lv.en+'</i></b>'+(lv.desc?'<span class="lv-desc">'+esc(lv.desc[0])+'<span class="en-x"> · '+esc(lv.desc[1])+'</span></span>':'')+'</span>'
        +'<span class="lv-pill">'+(lv.soon?'即将推出':d1?'✓ 完成':!o1?ico('lock',14,2):c1?'开始 ▶':'进入 ›')+'</span></button></div>';return;}
    lv.tasks.forEach(function(t,b){
      total++;var d=t.done();if(d){done++;ld++;}
      var open=pathTaskOpen(lv,t),isCur=cur&&cur[0]===a&&cur[1]===b;
      th+='<button type="button" data-path="'+a+'-'+b+'" class="lv-t'+(d?' done':'')+(isCur?' cur':'')+(!open?' lk':'')+'" onclick="pathGo('+a+','+b+')" aria-label="'+t.n+(d?' 已完成':'')+(!open?' 未解锁':'')+'">'
        +'<span class="lv-ic">'+ico(d?'check':(!open?'lock':t.ic),17,d?2.6:1.9)+'</span><span class="lv-tx"><b>'+t.n+'</b><small class="dim-en">'+t.en+'</small></span>'+(isCur?'<span class="lv-go">▶</span>':'')+'</button>';
    });
    var all=ld===lv.tasks.length,openLv=hubIsOpen(a),nm=lv.t.split(' · ')[1];
    h+='<div class="lv-card'+(openLv?' open':'')+(cur&&cur[0]===a?' cur':'')+(all?' all':'')+'" style="--c:'+st.c+';--bg:'+st.bg+'">'
      +'<button type="button" class="lv-hd" onclick="hubToggle('+a+')" aria-expanded="'+openLv+'"><span class="lv-emo">'+ico(st.e,24,1.7)+'</span><span class="lv-tt"><small>'+(lv.unit?'UNIT PROJECT':'LESSON '+(a+1))+'</small><b>'+nm+'<i class="dim-en"> '+lv.en+'</i></b></span>'
      +'<span class="lv-cnt">'+(all?'✓ ':'')+ld+'/'+lv.tasks.length+'</span><span class="lv-chev">'+(openLv?'⌃':'⌄')+'</span></button>'
      +(openLv?(lv.unit&&!TEACHER&&!unitReady()?'<div class="lv-soon" style="margin:0 12px 12px">学完三个精讲视频的 Lesson 1–3 以后解锁。已完成 '+unitCount()+' / 3<span class="en-x"> · Unlocks after Lessons 1–3 of all three videos ('+unitCount()+' / 3 done)</span></div>':'')+'<div class="lv-tasks">'+th+'</div>':'')+'</div>';
  });
  document.getElementById('hub-cards').innerHTML=h+'</div>';
  var hcEl=document.getElementById('hb-course');if(hcEl)hcEl.innerHTML=UNIT_MODE?'<b>单元任务</b>发帖和评论 <span class="en-x">Unit project: post &amp; comment</span>':'<b>精讲视频'+VD_CN[COURSE]+'</b>'+esc(COURSE_T[0]);
  var f=document.getElementById('unit-bar-fill');if(f)f.style.width=Math.round(done/total*100)+'%';
  var pn=document.getElementById('unit-prog-n');if(pn)pn.textContent=done+'/'+total;
  var hc=document.getElementById('hb-cont');
  if(hc&&UNIT_MODE&&!TEACHER&&!unitReady()){hc.innerHTML='<button type="button" class="hb-cont" onclick="goChallengeVideos()"><small>还没开放 · LOCKED</small><span class="hb-row"><span class="hb-ic">'+ico('lock',28,2)+'</span><span class="hb-tx"><b>先学完三个精讲视频</b><em>已完成 '+unitCount()+' / 3 · Finish Lessons 1–3 of all three videos</em></span></span><span class="hb-go">去学精讲视频 Go to the videos →</span></button>';}
  else if(hc){if(cur){var t=PATH[cur[0]].tasks[cur[1]],lv=PATH[cur[0]];
      hc.innerHTML='<div class="hb-cont-wrap"><button type="button" class="hb-cont" onclick="hubContinue()"><small>'+(done?'继续学习 · CONTINUE':'开始学习 · START')+'</small><span class="hb-row"><span class="hb-ic">'+ico(t.ic,28,1.8)+'</span><span class="hb-tx"><b>'+t.n+'</b><em><span class="en-x">'+t.en+' · </span>'+(UNIT_MODE?'单元任务':'Lesson '+(cur[0]+1))+' · '+lv.t.split(' · ')[1].replace(/\s+[A-Za-z].*$/,'')+'</em></span></span><span class="hb-go">'+(done?'继续 Continue':'开始 Start')+' →</span><span class="hb-mini-dog" aria-hidden="true"><img src="./dog-variants/dog-02.webp" alt=""></span></button></div>';}
    else hc.innerHTML='<button type="button" class="hb-cont" onclick="showReport()"><small>全部完成 · ALL DONE</small><span class="hb-row"><span class="hb-ic">'+ico('check',28,2.4)+'</span><span class="hb-tx"><b>'+(UNIT_MODE?'单元任务完成了！':'这条视频学完了！')+'</b><em>'+(UNIT_MODE?'You finished the unit project!':'You finished this video!')+'</em></span></span><span class="hb-go">看我的进度 See my progress →</span></button>';}
  var twb=document.getElementById('tw-box');if(twb){var keepPeek=twb.querySelector('.ol-peek');twb.innerHTML=twHtml();var freshPeek=twb.querySelector('.ol-peek');if(keepPeek&&freshPeek)freshPeek.replaceWith(keepPeek);}checkBadges();tabDot();
  if(typeof goalTile==='function')goalTile();if(typeof recapCheck==='function')recapCheck();
  if(newlyDone){
    var completed=PATH[newlyDone[0]].tasks[newlyDone[1]];
    pathCuePending=pathCueData(newlyDone[0],completed);
    var doneEl=document.querySelector('.lv-t[data-path="'+newlyDone[0]+'-'+newlyDone[1]+'"]');
    if(doneEl)doneEl.classList.add('just-done');
    var nextEl=document.querySelector('.lv-t.cur');if(nextEl)nextEl.classList.add('just-next');
    setTimeout(function(){document.querySelectorAll('.lv-t.just-done,.lv-t.just-next').forEach(function(el){el.classList.remove('just-done','just-next');});},750);
  }
  var activeScreen=document.querySelector('.screen.on');
  if(pathCuePending&&activeScreen&&activeScreen.id==='s-hub')showPathCue();
}
function pathGo(a,b){var lv=PATH[a],t=lv.tasks[b];
  if(lv.unit&&!TEACHER&&!unitReady()){guideSay('think','先学完三个精讲视频的 Lesson 1–3，单元任务就会打开（已完成 '+unitCount()+' / 3）。','Finish Lessons 1–3 of all three videos first, then the unit project opens ('+unitCount()+' / 3 done).',6000);return;}
  if(!pathTaskOpen(lv,t)){
    var prev=lv.tasks[lv.tasks.indexOf(t)-1];
    guideSay('think','先完成这一关的「'+prev.n+'」，这里就会打开。','Finish "'+prev.en+'" in this level first, then this one opens.',4500);return;}
  setLvBadge(lv.lv);
  t.go();}
function hubContinue(){var c=pathCurrent();if(c)pathGo(c[0],c[1]);else showReport();}
var UNITS=[{n:1,name:'挑战类视频',en:'Challenge videos',ex:'例子：铁蛋「我的新形象有没有很惊艳」',exen:'Example: Tyler’s makeover challenge',live:true},
  {n:2,name:'Genre 2',en:'Coming soon',live:false},{n:3,name:'Genre 3',en:'Coming soon',live:false}];
function pathProgress(){var d=0,t=0;PATH.forEach(function(lv){lv.tasks.forEach(function(x){t++;if(x.done())d++;});});return [d,t];}
// Units that are not out yet are hidden (the "更多单元正在制作中" line below the list says more are coming).
var SHOW_SOON_UNITS=false;
function renderHome(){var pr=pathProgress(),h='';
  UNITS.forEach(function(u){
    if(u.live){var pct=Math.round(pr[0]/pr[1]*100),lbl=pr[0]===0?'开始 Start':(pr[0]>=pr[1]?'复习 Review':'继续 Continue');
      h+='<div class="u-card live"><div class="u-top"><span class="u-n">第 '+u.n+' 单元<span class="en-auto"> · Unit '+u.n+'</span></span><span class="u-st">'+(pr[0]>=pr[1]?'已完成 ✓<span class="en-auto"> Done</span>':(pr[0]?'学习中<span class="en-auto"> In progress</span>':'未开始<span class="en-auto"> Not started</span>'))+'</span></div>'
        +'<div class="u-name">'+u.name+' <span class="en-auto">'+u.en+'</span></div><div class="u-ex">'+u.ex+'<span class="en-auto">'+u.exen+'</span></div>'
        +'<div class="u-prog"><div class="u-bar"><i style="width:'+pct+'%"></i></div><span>'+pr[0]+'/'+pr[1]+'</span></div>'
        +'<button type="button" class="pbtn u-go" onclick="openUnit('+u.n+')">'+lbl+' →</button></div>';}
    else if(SHOW_SOON_UNITS)h+='<div class="u-card soon" role="button" tabindex="0" onclick="unitLocked('+u.n+')"><div class="u-top"><span class="u-n">第 '+u.n+' 单元<span class="en-auto"> · Unit '+u.n+'</span></span><span class="u-st">🔒 即将推出<span class="en-auto"> Coming soon</span></span></div><div class="u-name">'+u.name+' <span class="en-auto">'+u.en+'</span></div><button type="button" class="sbtn u-go" aria-disabled="true">🔒 即将推出 Coming soon</button></div>';
  });
  document.getElementById('home-units').innerHTML=h;}
function goHome(){dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];homeStartLabel();show('s-home');}
// Only one unit open → skip the unit list. Returning learners jump straight into their next task.
function oneUnit(){return !SHOW_SOON_UNITS&&UNITS.filter(function(u){return u.live;}).length===1;}
function homeStarted(){return !!(S&&S.visit&&Object.keys(S.visit).length);}
function homeStart(){introMark();if(!oneUnit()){goUnits();return;}
  if(homeStarted()){try{openCourse(S.course||1);hubContinue();return;}catch(e){}}
  goChallengeVideos();}
function homeStartLabel(){var b=document.getElementById('home-start');if(!b)return;
  b.innerHTML=homeStarted()?'继续学习 <span class="en-x">Continue</span> →':'开始学习 <span class="en-x">Start learning</span> →';}
function goUnits(){dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];renderHome();show('s-units');}
function openUnit(n){if(n!==1)return;goChallengeVideos();}
var toastT=null;
function toast(cn,en){var t=document.getElementById('toast');t.innerHTML=esc(cn)+'<span class="en-auto">'+esc(en)+'</span>';t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on');},2200);}
function unitLocked(n){if(typeof guideHide==='function')guideHide();toast('尚未推出，敬请期待。','Not out yet. Stay tuned.');}
function openUnits(on){var el=document.getElementById('units-sheet');if(el)el.hidden=!on;}
document.addEventListener('DOMContentLoaded',function(){var h=document.getElementById('s-hub');if(h&&h.classList.contains('on'))document.body.classList.add('hub-on');});
try{var _h=document.getElementById('s-hub');if(_h&&_h.classList.contains('on'))document.body.classList.add('hub-on');}catch(e){}
function unlock(n){if(S.unlocked.indexOf(n)<0)S.unlocked.push(n);}
function markVideo(){if(!S.videoSeen){S.videoSeen=true;save();}}
// 看视频: watch once → guiding questions → watch again → summary. Nothing else is reachable until both viewings are done.
var watchStep=1;
function playHubDog(btn){if(btn)ollieAct(btn,'happy',850);}
function goChallengeVideos(){renderChallengeVideoHub();show('s-video-hub');}
function openGuidedVideo(){try{openCourse(1);exitUnit();}catch(e){showErr(e);try{if(COURSE!==1){applyCourseData(1);COURSE=1;S.course=1;save();}}catch(e2){showErr(e2);}try{renderHub();}catch(e3){showErr(e3);}show('s-hub');}}
function openCourse(n){switchCourse(n);exitUnit();renderHub();show('s-hub');}
function showErr(e){try{var m=(e&&(e.message||e.reason&&e.reason.message))||String(e);var b=document.getElementById('err-bar');if(!b){b=document.createElement('div');b.id='err-bar';b.style.cssText='position:fixed;left:12px;right:12px;top:12px;z-index:9999;background:#7A1F1F;color:#fff;font:12px/1.4 sans-serif;padding:10px 12px;border-radius:12px;box-shadow:0 6px 20px rgba(0,0,0,.25)';b.onclick=function(){b.remove();};document.body.appendChild(b);}
  b.textContent='出错了，请截图发给老师（点这里关闭）：'+m+(e&&e.stack?' | '+String(e.stack).split('\n').slice(0,2).join(' '):'');}catch(x){}}
window.addEventListener('error',function(ev){showErr(ev.error||ev.message);});
function goWatch(){
  document.getElementById('lvbadge').textContent='理解 Understand';
  watchStep=S.videoSeen?3:(S.watchStep||1);
  show('s-l1');renderWatch();
}
function watchNext(n,review,skipped){
  watchStep=n;
  if(!review&&n<3){S.watchStep=n;save();}
  if(n===3){S.watchStep=3;markVideo();renderL1MenuIfOpen();}
  renderWatch();window.scrollTo(0,0);hbRefresh();
  if(n===2&&!review)guideSay('think','带着问题再看一遍，也可以跳过。','Watch again with these questions, or skip.',7000);
  if(n===3&&!review)guideSay('happy',skipped?'好的！读一读简介，然后可以开始做题了。':'又看了一遍，很棒！读一读简介，然后可以开始做题了。',skipped?'OK! Read the summary, then you can start the tasks.':'Nice, you watched it again! Read the summary, then you can start the tasks.',6000);
}
function renderL1MenuIfOpen(){if(document.getElementById('s-l1menu').classList.contains('on'))renderL1Menu();}
function renderWatch(){
  for(var i=1;i<=3;i++)document.getElementById('watch-'+i).style.display=(i===watchStep)?'block':'none';
  var lbl=['第一遍 · First viewing','再看一遍（可选） · Watch again (optional)','简介 · Summary'];
  document.getElementById('watch-steps').innerHTML=lbl.map(function(t,i){return '<span class="ws'+(i+1<watchStep?' done':i+1===watchStep?' cur':'')+'">'+(i+1<watchStep?'✓ ':(i+1)+' ')+t+'</span>';}).join('<span class="ws-line"></span>');
  // while watching, hide the way out to other tasks
  var hb=document.getElementById('home-btn');
  if(hb)hb.style.visibility='visible';
}
function stagingDone(){return S.stageCorrect!==null&&S.stageCorrect!==undefined;}
// Lesson 3 opens only when ALL Lesson 2 tasks are done
function l1Missing(){var m=[];if(!S.videoSeen)m.push('看视频');if(!S.quizDone)m.push('理解题');if(!stagingDone())m.push('视频结构');if(!modesDone())m.push('它是怎么出现的');return m;}
function l1Complete(){return l1Missing().length===0;}
var NAV_STACK=[],NAV_BACK=false;
// Back goes UP, not through history: tab pages (学习 / 练习 / 我的) have no back button;
// every other page goes back to the tab you came from. The phone's back gesture does the same.
var NAV_NAME={'s-home':'首页','s-units':'学习单元','s-video-hub':'精讲视频','s-hub':'学习','s-prac':'练习','s-report':'我的'};
var NAV_ROOTS={'s-hub':'学习','s-prac':'练习','s-report':'我的'},NAV_ROOT=(function(){try{return sessionStorage.getItem('navcsm-root')||'s-hub';}catch(e){return 's-hub';}})();
function navParent(id){if(id==='s-home')return null;if(id==='s-units')return 's-home';if(id==='s-video-hub')return oneUnit()?'s-home':'s-units';if(id==='s-hub'||id==='s-video')return 's-video-hub';if(NAV_ROOTS[id])return id==='s-prac'||id==='s-report'?'s-home':null;return 's-hub';}
function goRoot(r){if(r==='s-prac')goPrac();else if(r==='s-report')showReport();else if(r==='s-home')goHome();else if(r==='s-units')goUnits();else if(r==='s-video-hub')goChallengeVideos();else backToHub();}
function navUp(){var cur=(document.querySelector('.screen.on')||{}).id,p=navParent(cur);if(p)goRoot(p);}
function navArm(id){try{if(!NAV_ROOTS[id]&&id!=='s-home'&&!(history.state&&history.state.sub))history.pushState({sub:1},'');}catch(e){}}
function navSave(){try{var v=curView();if(v)sessionStorage.setItem('navcsm-view',JSON.stringify(v));sessionStorage.setItem('navcsm-root',NAV_ROOT);}catch(e){}}
function show(id){
  if(UNIT_SCR[id])enterUnit();else if(UNIT_MODE&&(SCR_KEY[id]||id==='s-video'))exitUnit();
  var prevScr=(document.querySelector('.screen.on')||{}).id;
  if(prevScr==='s-home'&&id!=='s-home')introMark();
  if(id!=='s-games'&&typeof gmStop==='function')gmStop();
  if(typeof shStop==='function')shStop();
  if(prevScr!==id&&typeof logEv==='function')logEv('open',id);
  if(!NAV_BACK&&prevScr&&prevScr!==id){if(id==='s-hub'||id==='s-home'||id==='s-units')NAV_STACK=[];else{NAV_STACK.push(prevScr);if(NAV_STACK.length>30)NAV_STACK.shift();}}
  document.querySelectorAll('.screen').forEach(function(s){s.classList.remove('on')});
  document.getElementById(id).classList.add('on');if(typeof olGuideScarf==='function'){olGuideScarf();setTimeout(olPeek,50);}setTimeout(enBtnCheck,0);
  if(typeof pgSet==='function'&&pgEls(id).length&&(!NAV_BACK||PG[id]==null))pgSet(id,(S.pg&&S.pg[id])||0);   // resume on the page the learner left
  if(id!=='s-home'&&typeof armHistory==='function')armHistory();
  if(NAV_ROOTS[id])NAV_ROOT=id;navArm(id);setTimeout(navSave,0);
  var hb=document.getElementById('home-btn'),par=navParent(id);hb.style.visibility=(id==='s-home')?'hidden':'visible';document.querySelector('.topbar').classList.toggle('on-hub',id==='s-hub'||id==='s-home'||id==='s-units');document.querySelector('.topbar').classList.toggle('on-home',id==='s-home');
  var hbl=(typeof L1_SCREENS!=='undefined'&&L1_SCREENS.indexOf(id)>=0)?'← Lesson 2 任务':(typeof POST_SCREENS!=='undefined'&&POST_SCREENS.indexOf(id)>=0)?'← Lesson 3 任务':(typeof L2_SCREENS!=='undefined'&&L2_SCREENS.indexOf(id)>=0)?'← Lesson 4 任务':'返回关卡 Home';
  document.body.classList.toggle('hub-on',id==='s-hub');hbl=NAV_NAME[par]||'学习';hb.querySelector('.hb-lbl').textContent=hbl;setTimeout(function(){if(typeof hbRefresh==='function')hbRefresh();},0);hb.setAttribute('aria-label','返回 '+hbl.replace(/^←\s*/,''));
  if(typeof updateTabbar==='function')updateTabbar(id);
  if(!NAV_BACK&&typeof histPush==='function')setTimeout(histPush,0);
  if(id==='s-hub'&&pathCuePending)setTimeout(showPathCue,40);
  window.scrollTo(0,0);
  if(typeof guideScreen==='function')guideScreen(id);
  if(typeof maybeTour==='function'){maybeTour(id);scheduleWrap();closeVocab();}
}
function updateFans(){document.getElementById('fancount').textContent=S.fans;}

// ── LEVEL MENUS ──────────────────────────────────────────────
var L1_SCREENS=['s-l1','s-quiz','s-staging','s-staging-summary','s-modes'];
var L2_SCREENS=['s-l2','s-likes','s-write','s-reply','s-write-summary','s-peer'];  // commenting = Lesson 4
var POST_SCREENS=['s-postintro','s-post'];
function taskItem(n,title,en,desc,status,done,act){
  return '<button type="button" class="task-item'+(done?' task-done':'')+'" onclick="'+act+'">'
    +'<span class="task-num">'+(done?'✓':n)+'</span>'
    +'<span class="task-body"><span class="task-title">'+title+' <span class="dim-en">'+en+'</span></span><span class="task-desc">'+desc+'</span></span>'
    +'<span class="task-status'+(done?' ok':'')+'">'+status+'</span></button>';
}
function renderL1Menu(){
  var qd=!!S.quizDone, sd=S.stageCorrect!==null&&S.stageCorrect!==undefined;
  var miss=l1Missing();
  document.getElementById('l1-lock-note').innerHTML=miss.length
    ?'<div class="lock-note" data-en="Finish every Lesson 2 task to unlock Lesson 3. Still to do: '+escAttr(miss.join(', '))+'">完成 Lesson 2 的全部任务才能解锁 Lesson 3。还差：<strong>'+esc(miss.join('、'))+'</strong></div>'
    :'<div class="lock-note done" data-en="All of Lesson 2 is done, Lesson 3 is unlocked!">Lesson 2 全部完成，Lesson 3 已解锁！</div>';
  if(!miss.length&&!S.l1Done){unlock(2);S.l1Done=true;save();}
  document.getElementById('l1-tasks').innerHTML=
    taskItem(1,'看视频与简介','Watch the video','看视频（可以带着问题再看一遍），再读简介',S.videoSeen?'已看':(S.watchStep===2?'看了一遍':'未开始'),!!S.videoSeen,"tJump('l1')")
   +((S.videoSeen||TEACHER)
     ?taskItem(2,'理解题','Comprehension quiz','5 道选择题',qd?'已完成 '+S.qScore+'/5':'未开始',qd,"tJump('quiz')")
      +taskItem(3,'视频结构','Video structure','把视频片段和六个阶段配对',sd?'已完成 '+S.stageCorrect+'/'+stageData.length:'未开始',sd,"tJump('staging')")
      +taskItem(4,'它是怎么出现的','How does it appear?','是有人说的，屏幕上的字，还是画面里的动作？',modesDone()?'已完成':'未开始',modesDone(),"tJump('modes')")
     :'<div class="task-locked">'+'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>'
      +'<span data-ins="1" data-en="Watch the video first, and the other tasks will open.">先看视频，其他任务就会打开。</span></div>');
}
function renderL2Menu(){
  var names=['语言能力','外貌造型','家庭氛围'],h='';
  for(var i=0;i<3;i++){var d=S.dmDone&&S.dmDone[i];
    h+=taskItem(i+1,'弹幕第 '+(i+1)+' 轮','Danmu round '+(i+1),'找出评价「'+names[i]+'」的评论',d?'已完成':'未开始',d,"tJump('dm"+i+"')");}
  h+=taskItem(4,'为什么最火','Why so many likes?','想一想点赞最多的评论为什么受欢迎',S.likeGuess?'已完成':'未开始',!!S.likeGuess,"tJump('likes')");
  h+=taskItem(5,'写评论','Write a comment','用中文（也可以加表情、图片）写一条评论',S.commentChecked?'已完成':'未开始',!!S.commentChecked,"tJump('write')");
  h+=taskItem(6,'评论区与回复','Comment section &amp; reply','回复一条评论，并提交给老师',S.reply?'已完成':'未开始',!!S.reply,"tJump('reply')");
  h+=taskItem(7,'给同学的帖子写评论','Comment on classmates\' posts','去班级墙，给两位同学的视频笔记写评论',S.peerDone?'已完成':'未开始',!!S.peerDone,"tJump('peer')");
  document.getElementById('l2-tasks').innerHTML=h;
}
function showLevelMenu(n){
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  if(!TEACHER||true){backToHub();return;}
  document.getElementById('lvbadge').textContent=n===1?'理解 Understand':n===2?'发帖 Post':'评论 Comment';
  if(n===1){if(!S.videoSeen&&!TEACHER){goWatch();return;}renderL1Menu();show('s-l1menu');}
  else if(n===2){renderPostMenu();show('s-postmenu');}
  else{renderL2Menu();show('s-l2menu');}
}
var REENTER={'s-prac':function(){goPrac();},'s-video-hub':function(){goChallengeVideos();},'s-video':function(){if(vdCur){renderVideo();show('s-video');}else goChallengeVideos();},'s-weekly':function(){if(wkCur){renderWeekly();show('s-weekly');}else goWeekly();},'s-chall':function(){goChall();},'s-paste':function(){goPaste();},'s-script':function(){goScript();},'s-cards':function(){goCards();},'s-games':function(){goGames();},'s-l1':function(){goWatch();},'s-staging':function(){goStaging();},'s-staging-summary':function(){showStagingSummary();},'s-modes':function(){goModes();},
  's-l2':function(){tJump('dm'+(S.dmRound||0));},'s-likes':function(){goLikes();},'s-write':function(){goWriteComment();},
  's-write-summary':function(){showWriteSummary();},'s-reply':function(){goReply();},'s-postintro':function(){goPostIntro();},
  's-post':function(){goPost();},'s-peer':function(){goPeer();},'s-vocab':function(){goVocab();},'s-report':function(){showReport();}};
// Steps inside one screen (watch steps, quiz questions, danmu rounds): back goes to the previous step first.
// ── PAGES inside a screen (one idea per page) ──────────────
var PG={};
function pgEls(id){return document.querySelectorAll('#'+id+' > .pg');}
function pgSet(id,i){setTimeout(olTipScanSoon,0);var els=pgEls(id);if(!els.length)return;i=Math.max(0,Math.min(i,els.length-1));PG[id]=i;if(!S.pg)S.pg={};if(S.pg[id]!==i){S.pg[id]=i;save();}
  els.forEach(function(e,k){e.classList.toggle('pg-on',k===i);});
  var d=document.querySelector('#'+id+' > .pg-dots');if(d){var n=+d.getAttribute('data-n')||els.length,h='';
    for(var k=0;k<n;k++)h+='<span class="'+(k===i?'on':(k<i?'done':''))+'"></span>';d.innerHTML=h+'<b>'+Math.min(i+1,n)+' / '+n+'</b>';}
  window.scrollTo(0,0);if(id==='s-staging'&&typeof drawLines==='function')setTimeout(function(){drawLines();},30);
  if(typeof hbRefresh==='function')hbRefresh();if(typeof armHistory==='function')armHistory();if(i>0&&typeof maybeTour==='function')maybeTour(id);}
function pgNext(){var id=(document.querySelector('.screen.on')||{}).id;pgSet(id,(PG[id]||0)+1);}
function innerBackTarget(cur){
  if(cur&&PG[cur]>0&&pgEls(cur).length)return function(){pgSet(cur,PG[cur]-1);};
  if(cur==='s-l1'&&watchStep>1)return function(){watchNext(watchStep-1,true);};
  if(cur==='s-script'&&rdPage>0)return function(){rdGo(rdPage-1);};
  if(cur==='s-video'&&vdStep>0)return function(){vdGo(vdStep-1);};
  if(cur==='s-quiz'&&S.qIdx>0&&S.qPick&&S.qPick[S.qIdx-1]!=null)return function(){S.qIdx--;reviewQ();window.scrollTo(0,0);};
  if(cur==='s-l2'){var done=document.getElementById('dm-done').style.display==='block';var r=done?2:(S.dmRound||0)-1;
    if(r>=0)return function(){NAV_BACK=true;tJump('dm'+r);NAV_BACK=false;};}
  return null;
}
// Back from the first page of a task = the previous task (end of it), following the learning path.
function pgLast(id){pgSet(id,pgEls(id).length-1);}
var PREV_TASK={
  's-script':function(){goChallengeVideos();},
  's-cards':function(){goScript();},
  's-games':function(){goCards();},
  's-quiz':function(){goGames();},
  's-staging':function(){if(quizAllAnswered()){S.quizDone=true;S.qIdx=Qs.length;show('s-quiz');showQuizSummary();}else{S.quizDone=false;startQuiz();}},
  's-staging-summary':function(){goStaging();pgLast('s-staging');},
  's-modes':function(){showStagingSummary();},
  's-postintro':function(){goModes();},
  's-post':function(){goPostIntro();pgLast('s-postintro');},
  's-l2':function(){goPost();pgLast('s-post');},
  's-likes':function(){tJump('dm2');showDanmuDone();},
  's-write':function(){goLikes();if(S.likeGuess){whyDone=true;renderWhy();document.getElementById('why-btn').style.display='none';document.getElementById('likes-after').style.display='block';}},
  's-reply':function(){var cc=S.commentChecked;goWriteComment();S.commentChecked=cc;pgSet('s-write',1);},
  's-peer':function(){goWriteComment();pgLast('s-write');},
  's-write-summary':function(){goPeer();}
};
function prevTaskTarget(cur){
  if(!PREV_TASK[cur])return null;
  if(cur==='s-l2'&&(S.dmRound||0)>0)return null;   // inner danmu rounds handle themselves
  return function(){NAV_BACK=true;try{PREV_TASK[cur]();}finally{NAV_BACK=false;}};
}
function hbRefresh(){}
// Back: every view gets its own browser-history entry, so the phone's back button, Safari's edge swipe
// and our back button all step through the same list, one view at a time.
function armHistory(){}
try{if('scrollRestoration' in history)history.scrollRestoration='manual';}catch(e){}
window.addEventListener('popstate',function(){closeVocab();var pp=document.getElementById('pop');if(pp&&!pp.hidden)popHide();var ws=document.getElementById('wb-sheet');if(ws)ws.hidden=true;
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  var cur=(document.querySelector('.screen.on')||{}).id;if(cur==='s-cards'&&prRound){quitRound();}if(cur==='s-games'&&typeof gm!=='undefined'&&gm){gmQuit();}
  NAV_BACK=true;try{navUp();}finally{NAV_BACK=false;}window.scrollTo(0,0);});
window.addEventListener('pagehide',function(){navSave();});
// Installed app (no browser swipe of its own): swipe right from the left edge to go back.
(function(){var standalone=(window.navigator.standalone===true)||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
  if(!standalone)return;var sx=0,sy=0,st=0,ok=false;
  document.addEventListener('touchstart',function(e){var t=e.touches[0];ok=t.clientX<30;sx=t.clientX;sy=t.clientY;st=Date.now();},{passive:true});
  document.addEventListener('touchend',function(e){if(!ok)return;ok=false;var t=e.changedTouches[0],dx=t.clientX-sx,dy=Math.abs(t.clientY-sy);
    if(dx>70&&dy<60&&Date.now()-st<800)homeBtnClick();},{passive:true});
})();
// Back always returns to the view you saw before (screen + page inside it), whatever it was.
var HIST=[],histHold=0,histIdx=-1;
function curView(){var id=(document.querySelector('.screen.on')||{}).id;if(!id)return null;var sub='';
  try{if(pgEls(id).length)sub=PG[id]||0;
  else if(id==='s-script')sub=rdPage;
  else if(id==='s-video'&&vdCur)sub=vdCur.id+':'+vdStep;
  else if(id==='s-l1')sub=watchStep;
  else if(id==='s-weekly'&&wkCur)sub=wkCur.id;
  else if(id==='s-quiz')sub=S.qIdx||0;
  else if(id==='s-l2'){var dd=document.getElementById('dm-done');sub=(S.dmRound||0)+(dd&&dd.style.display==='block'?'d':'');}}catch(e){}
  return {id:id,sub:String(sub)};}
function histPush(){return;if(NAV_BACK||Date.now()<histHold)return;if(histIdx<0){histInit();return;}var v=curView();if(!v)return;var t=HIST[histIdx];
  if(t&&t.id===v.id&&t.sub===v.sub)return;
  HIST=HIST.slice(0,histIdx+1);HIST.push(v);histIdx=HIST.length-1;
  try{if(histIdx===0)history.replaceState({nv:0,v:v},'');else history.pushState({nv:histIdx,v:v},'');}catch(e){}}
// record the first screen as soon as the app is up, so it is the first step back
function histInit(){if(histIdx>=0)return;histIdx=0;  // reload: come back to the page you were on
  var done=false;try{var v=JSON.parse(sessionStorage.getItem('navcsm-view')||'null');if(v&&v.id&&v.id!=='s-home'&&document.getElementById(v.id)){restoreView(v);done=true;}}catch(e){}
  if(!done&&introSeen()&&(document.querySelector('.screen.on')||{}).id==='s-home'){try{openCourse(S.course||1);}catch(e){goUnits();}}}
// first visit: show the intro (home) page; after that, open straight to the current lesson page
function introSeen(){try{if(localStorage.getItem('navcsm-intro'))return true;}catch(e){}return !!(S&&((S.visit&&Object.keys(S.visit).length)||S.xp));}
function introMark(){try{localStorage.setItem('navcsm-intro','1');}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',histInit);else setTimeout(histInit,0);
function restoreView(v){NAV_BACK=true;try{var id=v.id,sub=v.sub;
  if(id==='s-video'){var p=sub.split(':'),vv=vidList().filter(function(x){return x.id===p[0];})[0];if(vv){vdCur=vv;vdStep=+p[1]||0;renderVideo();show('s-video');}else backToHub();}
  else if(id==='s-weekly'){var w=WEEKLY.filter(function(x){return x.id===sub;})[0];if(w){wkCur=w;renderWeekly();show('s-weekly');}else goWeekly();}
  else if(id==='s-hub')backToHub();else if(id==='s-home')goHome();else if(id==='s-units')goUnits();
  else if(REENTER[id])REENTER[id]();else show(id);
  if(id==='s-script'&&sub!=='')rdGo(+sub);
  else if(id==='s-l1'&&sub!==''&&+sub!==watchStep)watchNext(+sub,true);
  else if(id==='s-quiz'){var q=+sub;if(S.qPick&&S.qPick[q]!=null){S.qIdx=q;reviewQ();}}
  else if(id==='s-l2'){tJump('dm'+(parseInt(sub,10)||0));if(/d/.test(sub))showDanmuDone();}
  else if(pgEls(id).length&&sub!=='')pgSet(id,+sub);
  }finally{NAV_BACK=false;}}
function homeBtnClick(){
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  var vp=document.getElementById('vpop');if(vp&&!vp.hidden){closeVocab();return;}
  var pp=document.getElementById('pop');if(pp&&!pp.hidden){popHide();return;}
  var cur=(document.querySelector('.screen.on')||{}).id;
  if(cur==='s-cards'&&prRound){quitRound();return;}
  if(cur==='s-games'&&typeof gm!=='undefined'&&gm){gmQuit();return;}
  navUp();
}
document.addEventListener('click',function(){setTimeout(histPush,80);},true);

function startLevel(n){
  if(S.unlocked.indexOf(n)<0)return;
  var labels=['','理解 Understand','发帖 Post','评论 Comment'];
  document.getElementById('lvbadge').textContent=labels[n];
  showLevelMenu(n);
}


// ── LESSON 1: SCRIPT + WORD CARDS ─────────────────────────────
var SCRIPT=[{"n": 1, "sp": "铁蛋", "spe": "Tyler", "zh": "大家好", "en": "Hi everyone", "act": "地点：家里", "acte": "Location: at home"}, {"n": 2, "sp": "铁蛋", "spe": "Tyler", "zh": "我是在中国待了17年的", "en": "I am the one who has stayed in China for 17 years"}, {"n": 3, "sp": "铁蛋", "spe": "Tyler", "zh": "老内铁蛋。", "en": "Laonei Tiedan."}, {"n": 4, "sp": "铁蛋", "spe": "Tyler", "zh": "你们留言都说我中文太溜了", "en": "You all said in your comments that my Chinese is too fluent"}, {"n": 5, "sp": "铁蛋", "spe": "Tyler", "zh": "说话跟本地大爷大妈似的。", "en": "that I talk like the local old men and women."}, {"n": 6, "sp": "铁蛋", "spe": "Tyler", "zh": "你今年多大了？", "en": "How old are you this year?", "act": "地点换到市场里的小饭馆，他在跟别的客人聊天", "acte": "Location changes to a small restaurant in a local market; he is chatting with another customer"}, {"n": 7, "sp": "铁蛋", "spe": "Tyler", "zh": "有老婆吗？", "en": "Do you have a wife?"}, {"n": 8, "sp": "铁蛋", "spe": "Tyler", "zh": "你一个月赚多少钱儿？", "en": "How much money do you earn a month?"}, {"n": 9, "sp": "铁蛋", "spe": "Tyler", "zh": "不看我这一头黄毛", "en": "If you don't look at my head of blond hair", "act": "回到家里。捋自己的头发", "acte": "Back at home. He strokes his own hair"}, {"n": 10, "sp": "铁蛋", "spe": "Tyler", "zh": "根本听不出来我是个老外", "en": "you can't tell at all that I'm a foreigner", "act": "手指指向屏幕外的观众", "acte": "points at the viewers off screen"}, {"n": 11, "sp": "铁蛋", "spe": "Tyler", "zh": "行，今天我就把这黄毛整黑。", "en": "OK, today I'll make this blond hair black.", "act": "手指来回点屏幕外的观众", "acte": "jabs his finger at the viewers off screen"}, {"n": 12, "sp": "铁蛋", "spe": "Tyler", "zh": "看看你们到底骗没骗我。", "en": "to see whether you lied to me or not.", "act": "站起来准备开始", "acte": "stands up, ready to start"}, {"n": 13, "sp": "铁蛋", "spe": "Tyler", "zh": "小助手上线。", "en": "The little assistant is online.", "act": "妻子出镜", "acte": "his wife appears on camera"}, {"n": 14, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "来啦！", "en": "Coming!", "act": "非常激动，声音很高", "acte": "very excited, high voice"}, {"n": 15, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "准备好了吗？", "en": "Ready?"}, {"n": 16, "sp": "铁蛋", "spe": "Tyler", "zh": "我等了十七年这事。", "en": "I've waited seventeen years for this."}, {"n": 17, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "你等了十七年", "en": "You've waited seventeen years"}, {"n": 18, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "我等这一刻也等好久了！", "en": "I've waited a long time for this moment too!"}, {"n": 19, "sp": "铁蛋", "spe": "Tyler", "zh": "真凉。", "en": "So cold.", "act": "老婆往他头发上抹东西，他冷得大叫", "acte": "his wife puts something on his hair; he screams from the cold"}, {"n": 20, "sp": "铁蛋", "spe": "Tyler", "zh": "扎头皮。", "en": "It stings the scalp.", "act": "冷得大叫", "acte": "screams from the cold"}, {"n": 21, "sp": "铁蛋", "spe": "Tyler", "zh": "真凉。", "en": "So cold.", "act": "冷得大叫", "acte": "screams from the cold"}, {"n": 22, "sp": "铁蛋", "spe": "Tyler", "zh": "挺帅的", "en": "Pretty handsome.", "act": "转头给观众看，笑", "acte": "turns his head to show the viewers, laughs"}, {"n": 23, "sp": "铁蛋", "spe": "Tyler", "zh": "不一样了哈。", "en": "You look different.", "act": "换了一个镜头，不是连着的", "acte": "another shot, not continuous"}, {"n": 24, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "是不是", "en": "Right?", "act": "语调上扬，停顿", "acte": "rising tone, pause"}, {"n": 25, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "还是黑色比较有立体感？", "en": "Black still looks more three-dimensional?", "act": "镜头转向老婆", "acte": "the camera turns to his wife"}, {"n": 26, "sp": "铁蛋", "spe": "Tyler", "zh": "是的。", "en": "Yes."}, {"n": 27, "sp": "铁蛋", "spe": "Tyler", "zh": "辛苦了老婆。", "en": "Thanks for your hard work, wife.", "act": "老婆把他的眉毛画黑了，他对着镜头做鬼脸", "acte": "his wife has made his eyebrows black; he pulls a face at the camera"}, {"n": 28, "sp": "铁蛋", "spe": "Tyler", "zh": "好认真工作。", "en": "Working so seriously."}, {"n": 29, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "给钱吗？", "en": "Will you pay me?"}, {"n": 30, "sp": "铁蛋", "spe": "Tyler", "zh": "我的钱都在你那。", "en": "All my money is with you."}, {"n": 31, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "你也有点零花。", "en": "You also have a little pocket money."}, {"n": 32, "sp": "铁蛋", "spe": "Tyler", "zh": "你看", "en": "Look", "act": "眼神转向观众，停顿", "acte": "he looks at the viewers, pause"}, {"n": 33, "sp": "铁蛋", "spe": "Tyler", "zh": "文化上也是", "en": "It's cultural too", "act": "停顿", "acte": "pause"}, {"n": 34, "sp": "铁蛋", "spe": "Tyler", "zh": "妻管严呐！", "en": "Henpecked husband!"}, {"n": 35, "sp": "铁蛋", "spe": "Tyler", "zh": "挺好的。", "en": "Pretty good.", "act": "老婆停下来了，他以为弄完了", "acte": "his wife stops, and he thinks it's finished"}, {"n": 36, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "还没完事儿呢。", "en": "It's not finished yet."}, {"n": 37, "sp": "铁蛋", "spe": "Tyler", "zh": "啊？", "en": "Huh?"}, {"n": 38, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "隐形眼镜", "en": "Contact lenses"}, {"n": 39, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "办事办全套。", "en": "If you do something, do the whole set."}, {"n": 40, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "往前看别跑。", "en": "Look forward, don't move away.", "act": "老婆想给他戴隐形眼镜", "acte": "his wife is trying to put the contact lenses in his eyes"}, {"n": 41, "sp": "花字", "spe": "On-screen text", "zh": "眼皮咬合力堪比鳄鱼", "en": "Eyelid bite force rivals a crocodile's", "act": "背景音「你过来啊！」，老婆在笑，屏幕上弹出这行字", "acte": "background voice: “Come here!”, his wife laughs, and this text pops up on screen"}, {"n": 42, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "你别使劲闭", "en": "Don't squeeze them shut so hard"}, {"n": 43, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "我越给你扒你越……", "en": "The more I pull them open, the more you…"}, {"n": 44, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "睁睁睁往下看。", "en": "Open, open, open, look down."}, {"n": 45, "sp": "铁蛋", "spe": "Tyler", "zh": "天哪。", "en": "Oh my gosh.", "orig": "Oh my gosh.", "act": "画面突然变成黑白漫画风，停顿，背景音「救命，救命」。他说英文，没有字幕", "acte": "the picture suddenly turns into a black-and-white comic, pause, background voice “Help, help”. He speaks English, with no caption"}, {"n": 46, "sp": "铁蛋", "spe": "Tyler", "zh": "这不可能。", "en": "That's impossible.", "orig": "That's impossible.", "act": "说的是英文，字幕是中文", "acte": "said in English, with a Chinese caption"}, {"n": 47, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "觉得你这把要成功了，", "en": "I think you'll succeed this time,", "act": "他自己戴隐形眼镜，从背后拍镜子里的他", "acte": "he puts the lens in himself; filmed from behind, in the mirror"}, {"n": 48, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "别闭别闭", "en": "Don't close, don't close", "act": "他戴进去了，老婆提醒他", "acte": "he gets it in; his wife reminds him"}, {"n": 49, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "wow good job！", "en": "wow, good job!", "act": "镜头转过来，正着拍他", "acte": "the camera turns to film him from the front"}, {"n": 50, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "咱看看两只眼睛的区别。", "en": "Let's look at the difference between the two eyes.", "act": "镜头放大到两只眼睛", "acte": "the camera zooms in on the two eyes"}, {"n": 51, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "哇～", "en": "Wow~"}, {"n": 52, "sp": "铁蛋", "spe": "Tyler", "zh": "好！我们走！", "en": "OK! Let's go!", "orig": "OK! Let's go!", "act": "地点换到小区外面，他戴上了口罩", "acte": "location changes to outside in the neighbourhood; he has put on a mask"}, {"n": 53, "sp": "铁蛋", "spe": "Tyler", "zh": "孩子们来了。", "en": "Here come the kids."}, {"n": 54, "sp": "铁蛋", "spe": "Tyler", "zh": "这小小小姑娘真好看呐！", "en": "This tiny little girl is really pretty!", "act": "跟孩子们说话", "acte": "talking to his children"}, {"n": 55, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "谁？", "en": "Who?"}, {"n": 56, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "谁说你俩好看？", "en": "Who said you two are pretty?", "act": "老婆凑近女儿，拉着她的手", "acte": "his wife leans in to the daughter and holds her hand"}, {"n": 57, "sp": "女儿", "spe": "his daughter", "zh": "爸爸！", "en": "Daddy!"}, {"n": 58, "sp": "儿子", "spe": "his son", "zh": "你谁啊你？", "en": "Who are you?"}, {"n": 59, "sp": "铁蛋", "spe": "Tyler", "zh": "你怎么知道是我？", "en": "How do you know it's me?", "orig": "How do you know is me?", "act": "说英文，有中文字幕", "acte": "in English, with a Chinese caption"}, {"n": 60, "sp": "铁蛋", "spe": "Tyler", "zh": "现在不像中国人吗？", "en": "I don't look Chinese now?", "orig": "Don't like Chinese right now?"}, {"n": 61, "sp": "儿子", "spe": "his son", "zh": "不像。", "en": "No.", "orig": "No, you don't."}, {"n": 62, "sp": "儿子", "spe": "his son", "zh": "更像美国人。", "en": "More like an American.", "orig": "More American."}, {"n": 63, "sp": "铁蛋", "spe": "Tyler", "zh": "你喜欢这个头发，还是原来的？", "en": "Do you like this hair, or the original one?", "orig": "You like this hair or another one?"}, {"n": 64, "sp": "儿子", "spe": "his son", "zh": "原来的。", "en": "The original one.", "orig": "Another hair."}, {"n": 65, "sp": "铁蛋", "spe": "Tyler", "zh": "原来的头发更好。好吧，哈哈哈。", "en": "The original hair is better. Okay, hahaha.", "orig": "Another hair better. Okay. hhhhhh", "act": "老婆在笑", "acte": "his wife laughs"}, {"n": 66, "sp": "儿子", "spe": "his son", "zh": "你能把它洗掉吗？", "en": "Could you wash it out?", "orig": "Could you wash it up?"}, {"n": 67, "sp": "铁蛋", "spe": "Tyler", "zh": "好，我会洗掉的。", "en": "Yeah, I will wash it out.", "orig": "Yeah, I will wash it."}, {"n": 68, "sp": "儿子", "spe": "his son", "zh": "你看起来像个傻乎乎的美国人。", "en": "You look like a silly American.", "orig": "You looks like a stupid American."}, {"n": 69, "sp": "女儿", "spe": "his daughter", "zh": "爸爸！爸爸！", "en": "Daddy! Daddy!", "orig": "Daddy! Daddy!", "act": "哥哥跟爸爸说话的时候，女儿也想跟爸爸说话", "acte": "while her brother talks to him, the daughter wants to talk to Daddy too"}, {"n": 70, "sp": "儿子", "spe": "his son", "zh": "我本来在后面没看到脸，", "en": "I was behind and didn't see your face at first,"}, {"n": 71, "sp": "儿子", "spe": "his son", "zh": "还寻思什么", "en": "and I was wondering what"}, {"n": 72, "sp": "儿子", "spe": "his son", "zh": "有什么别的外国人。", "en": "other foreigner there was."}, {"n": 73, "sp": "铁蛋", "spe": "Tyler", "zh": "大婶，那个8路车站在哪你知道吗？", "en": "Auntie, do you know where the No. 8 bus stop is?", "act": "去见丈母娘，朝她走过去", "acte": "going to meet his mother-in-law; he walks towards her"}, {"n": 74, "sp": "丈母娘", "spe": "his mother-in-law", "zh": "哈哈哈哈哈……", "en": "Hahahahaha…", "act": "她本来想回答，后来认出了他，笑了起来", "acte": "she was going to answer, then recognised him and started laughing"}, {"n": 75, "sp": "铁蛋", "spe": "Tyler", "zh": "这附近有没有买菜的？", "en": "Is there a place to buy groceries near here?"}, {"n": 76, "sp": "铁蛋", "spe": "Tyler", "zh": "在哪买菜？", "en": "Where can I buy groceries?"}, {"n": 77, "sp": "铁蛋", "spe": "Tyler", "zh": "告诉我", "en": "Tell me"}, {"n": 78, "sp": "铁蛋", "spe": "Tyler", "zh": "我想买点菜。", "en": "I want to buy some groceries."}, {"n": 79, "sp": "丈母娘", "spe": "his mother-in-law", "zh": "我不认识你。", "en": "I don't know you."}, {"n": 80, "sp": "丈母娘", "spe": "his mother-in-law", "zh": "哈哈哈哈哈。我在老远觉着是。", "en": "Hahahaha. From far away I thought it was you."}, {"n": 81, "sp": "丈母娘", "spe": "his mother-in-law", "zh": "这么越往这走越感觉像。", "en": "The closer I came, the more it felt like you."}, {"n": 82, "sp": "铁蛋的老婆", "spe": "Tyler's wife", "zh": "我看俺妈这样", "en": "I'm watching my mom like this", "act": "身体往前倾", "acte": "leans her body forward"}, {"n": 83, "sp": "铁蛋", "spe": "Tyler", "zh": "更像中国人了？", "en": "Look more like a Chinese person now?"}, {"n": 84, "sp": "丈母娘", "spe": "his mother-in-law", "zh": "戴眼镜挺像的。", "en": "With glasses you look quite like one."}, {"n": 85, "sp": "铁蛋", "spe": "Tyler", "zh": "是不是？", "en": "Right?"}, {"n": 86, "sp": "儿子", "spe": "his son", "zh": "这脸型就是太白了。", "en": "This face shape is just too white."}, {"n": 87, "sp": "铁蛋", "spe": "Tyler", "zh": "对。", "en": "Right."}, {"n": 88, "sp": "铁蛋", "spe": "Tyler", "zh": "俏白俏白的！", "en": "So white, so white!"}, {"n": 89, "sp": "花字", "spe": "On-screen text", "zh": "伪装失败", "en": "Disguise failed", "act": "屏幕上弹出四个字", "acte": "four characters pop up on screen"}];
var SC_STAGES=[["打招呼", "Greeting", 1, 3], ["动机", "Motivation", 4, 10], ["挑战设定", "Challenge set-up", 11, 12], ["准备", "Preparation", 13, 51], ["挑战过程", "Challenge process", 52, 88], ["结果", "Result", 89, 89]];
var L1_WORDS=[["待", "dāi", "to stay", 2], ["溜", "liù", "fluent, smooth (informal)", 4], ["本地", "běndì", "local", 5], ["大爷大妈", "dàye dàmā", "old folks (local uncles and aunties)", 5], ["赚", "zhuàn", "to earn", 8], ["老外", "lǎowài", "foreigner (informal)", 10], ["黄毛", "huáng máo", "blond hair (informal)", 9], ["根本", "gēnběn", "at all (with a negative)", 10], ["整黑", "zhěng hēi", "to make it black (informal)", 11], ["到底", "dàodǐ", "on earth; after all", 12], ["骗", "piàn", "to fool; to lie to", 12], ["小助手", "xiǎo zhùshǒu", "little helper; assistant", 13], ["上线", "shàngxiàn", "to go online; to show up", 13], ["帅", "shuài", "handsome", 22], ["立体感", "lìtǐgǎn", "a well-defined, three-dimensional look", 25], ["辛苦了", "xīnkǔ le", "thanks for your hard work", 27], ["零花", "línghuā", "pocket money", 31], ["妻管严", "qīguǎnyán", "henpecked (joking)", 34], ["隐形眼镜", "yǐnxíng yǎnjìng", "contact lenses", 38], ["全套", "quántào", "the whole set", 39], ["使劲", "shǐjìn", "to use force; hard", 42], ["睁", "zhēng", "to open (the eyes)", 44], ["区别", "qūbié", "difference", 50], ["寻思", "xúnsi", "to think; to wonder (informal)", 71], ["大婶", "dàshěn", "auntie; ma'am", 73], ["买菜", "mǎi cài", "to buy groceries", 75], ["认识", "rènshi", "to know (a person); to recognise", 79], ["脸型", "liǎnxíng", "face shape", 86], ["伪装", "wěizhuāng", "disguise", 89], ["失败", "shībài", "to fail; failure", 89], ["俏白", "qiàobái", "fair-skinned, nicely pale (joking about himself)", 88]];
var L1_PATS=[["你们留言都说……", "You all said in the comments…", 4, ["你们留言都说"]], ["跟……似的", "just like …", 5, ["跟", "似的"]], ["根本……不……", "not … at all", 10, ["根本", "不出来"]], ["把……整黑", "dye … black (把 + thing + verb)", 11, ["把", "整黑"]], ["看看……到底……没……", "see whether … or not", 12, ["看看", "到底", "没"]], ["挺……的", "pretty …; quite …", 22, ["挺", "的"]], ["还是……比较……", "… is better after all", 25, ["还是", "比较"]], ["办事办全套", "if you do it, do the whole thing", 39, ["办事办全套"]], ["越……越……", "the more … the more …", 81, ["越", "越"]], ["觉得……要……了", "I think … is about to …", 47, ["觉得", "要", "了"]], ["更……了", "more … now", 83, ["更", "了"]], ["就是太……了", "just too …", 86, ["就是太", "了"]]];
function scLine(n){for(var i=0;i<SCRIPT.length;i++)if(SCRIPT[i].n===n)return SCRIPT[i];return null;}
// mark key words (orange) and the pattern pieces of each pattern's example line (underline)
function scMarkup(n,zh){
  var marks=new Array(zh.length).fill('');
  var R0=srs();
  L1_WORDS.forEach(function(w,wi){var c=(R0[KP+'w'+wi]&&R0[KP+'w'+wi].b>=1)?'kw ok':'kw',i=zh.indexOf(w[0]);while(i>=0){for(var k=0;k<w[0].length;k++)marks[i+k]=marks[i+k]||c;i=zh.indexOf(w[0],i+w[0].length);}});
  L1_PATS.forEach(function(pt,pi){if(pt[2]!==n)return;var ok=R0[KP+'p'+pi]&&R0[KP+'p'+pi].b>=1,from=0;pt[3].forEach(function(f){var i=zh.indexOf(f,from);if(i<0)return;for(var k=0;k<f.length;k++)marks[i+k]=(marks[i+k]?marks[i+k]+' ':'')+(ok?'kp kpok':'kp');from=i+f.length;});});
  var h='',cur=null,buf='';
  for(var i=0;i<zh.length;i++){if(marks[i]!==cur){if(buf)h+=cur?'<span class="'+cur+'">'+esc(buf)+'</span>':esc(buf);buf='';cur=marks[i];}buf+=zh[i];}
  if(buf)h+=cur?'<span class="'+cur+'">'+esc(buf)+'</span>':esc(buf);
  return h;
}
var RD_PAGES=[[1,3],[4,10],[11,15],[16,21],[22,26],[27,34],[35,41],[42,51],[52,58],[59,69],[70,78],[79,89]];
var RD_AV={'铁蛋':['铁','#D86B40'],'铁蛋的老婆':['妻','#BC96A0'],'女儿':['女','#DE8460'],'儿子':['儿','#5B939C'],'丈母娘':['丈','#498336']};
var RD_SPE={'铁蛋':'Tyler','铁蛋的老婆':'Tyler\'s wife','女儿':'his daughter','儿子':'his son','丈母娘':'his mother-in-law'};
var rdPage=0,rdShown=1,rdPicked={};
function rdLines(p){var r=RD_PAGES[p];return SCRIPT.filter(function(L){return L.n>=r[0]&&L.n<=r[1];});}
function rdAuto(){return S.rdAuto!==false;}
function goScript(){
  markVideo();setLvBadge(0);
  rdPage=Math.max(0,Math.min(S.rdPage||0,RD_PAGES.length-1));
  rdShown=rdPage<=(S.rdDone==null?-1:S.rdDone)?99:1;
  rdSetAutoBtn();rdRender();show('s-script');renderHub();
}
function rdBubble(L,isNew){
  var acts='<div class="rd-acts"><button type="button" class="sc-btn" aria-label="听 Listen" onclick="scSay('+L.n+')">🔊</button><button type="button" class="sc-btn en" onclick="scEn('+L.n+')">EN</button>'+(shOK()?'<button type="button" class="sc-btn sh-btn" id="sh-'+L.n+'" aria-label="跟读 Repeat after" onclick="shRec('+L.n+')">🎤</button>':'')+'</div><div class="sh-box" id="shb-'+L.n+'"></div>';
  if(L.sp==='字幕'||L.sp==='花字')return '<div class="rd-sys'+(isNew?' rd-in':'')+'" id="sc-'+L.n+'"><div class="rd-sp">'+esc(L.sp+' '+L.spe)+'</div><div class="sc-zh">'+scMarkup(L.n,L.zh)+'</div><div class="sc-en">'+esc(L.en)+'</div>'+acts+'</div>';
  var av=RD_AV[L.sp]||[L.sp.charAt(0),'#8C735F'],me=L.sp===MAIN_SP;
  return '<div class="rd-msg'+(me?' me':'')+(isNew?' rd-in':'')+'" id="sc-'+L.n+'"><span class="rd-av" style="background:'+av[1]+'" aria-hidden="true">'+av[0]+'</span><div class="rd-bub"><div class="rd-sp">'+esc(L.sp)+' <i>'+esc(L.spe)+'</i></div>'
    +(L.orig?'<div class="sc-orig">英文原话 Said in English: '+esc(L.orig)+'</div>':'')
    +'<div class="sc-zh">'+scMarkup(L.n,L.zh)+'</div>'+(L.act?'<div class="sc-act">（'+esc(L.act)+'）</div>':'')+'<div class="sc-en">'+esc(L.en)+(L.acte?' <i>('+esc(L.acte)+')</i>':'')+'</div>'+acts+'</div></div>';
}
function rdRender(anim){
  var lines=rdLines(rdPage),n=lines.length,sh=Math.min(rdShown,n),last=rdPage===RD_PAGES.length-1;
  document.getElementById('rd-fill').style.width=((rdPage+sh/n)/RD_PAGES.length*100)+'%';
  document.getElementById('rd-n').textContent='第 '+(rdPage+1)+' / '+RD_PAGES.length+' 段';
  var kn=0,R1=srs();L1_WORDS.forEach(function(w,i){if(R1[KP+'w'+i]&&R1[KP+'w'+i].b>=1)kn++;});document.getElementById('rd-known').innerHTML=kn?'<div class="rd-known"><i></i>绿色是你已经学会的词 <b>'+kn+'/'+L1_WORDS.length+'</b><span>Green = words you know</span></div>':'';
  var h='';for(var i=0;i<sh;i++)h+=rdBubble(lines[i],anim&&i===sh-1);
  document.getElementById('sc-list').innerHTML=h;
  var f='';
  if(sh<n)f='<button type="button" class="pbtn rd-more" onclick="rdMore()">▶ 下一句 <span>Next line</span></button>';
  else f=rdQuizHtml(rdPage,last);
  if(rdPage>0)f+='<button type="button" class="rd-prev" onclick="rdGo('+(rdPage-1)+')">‹ 上一段 Previous part</button>';
  var ft=document.getElementById('rd-foot');ft.innerHTML=f;addEnToggles(ft);
  scheduleWrap();
}
function rdMore(){var lines=rdLines(rdPage);rdShown=Math.min(rdShown+1,lines.length);rdRender(true);
  var L=lines[rdShown-1];if(rdAuto())speak(L.zh);
  setTimeout(function(){var f=document.getElementById('rd-foot');if(f&&f.scrollIntoView)f.scrollIntoView({block:'end',behavior:'smooth'});},30);}
function rdShowAll(){rdShown=99;rdRender();}
function rdSetAutoBtn(){var b=document.getElementById('rd-auto-btn');if(!b)return;var on=rdAuto();b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'🔊 自动朗读 Auto-read':'🔇 自动朗读 Auto-read';}
function rdToggleAuto(){S.rdAuto=!rdAuto();save();rdSetAutoBtn();}
function rdPick3(arr,avoid,k,p){var o=arr.filter(function(x){return avoid.indexOf(x)<0;}),out=[];for(var i=0;i<o.length&&out.length<k;i++){var x=o[(p*7+i*5)%o.length];if(out.indexOf(x)<0)out.push(x);}return out;}
function rdQ(p){
  var r=RD_PAGES[p],lines=rdLines(p),ws=[],ps=[],q;
  L1_WORDS.forEach(function(w,i){if(w[3]>=r[0]&&w[3]<=r[1])ws.push(i);});
  L1_PATS.forEach(function(x,i){if(x[2]>=r[0]&&x[2]<=r[1])ps.push(i);});
  if((p%3===2||!ws.length)&&ps.length){var P=L1_PATS[ps[0]];
    q={k:KP+'p'+ps[0],say:scLine(P[2]).zh,q:'「'+P[0]+'」是什么意思？',qen:'What does this pattern mean?',right:P[1],wrong:rdPick3(L1_PATS.map(function(x){return x[1];}),[P[1]],2,p),line:P[2]};}
  else if(ws.length){var wi=ws[p%ws.length],W=L1_WORDS[wi],L=scLine(W[3]);
    if(p%2===1&&L.zh.replace(W[0],'').length>=5&&L.zh.indexOf(W[0])===L.zh.lastIndexOf(W[0]))q={k:KP+'w'+wi,say:W[0],q:L.zh.replace(W[0],'＿＿'),qen:'Which word fills the gap? ('+L.en+')',right:W[0],wrong:rdPick3(L1_WORDS.map(function(x){return x[0];}),[W[0]],2,p),line:W[3]};
    else q={k:KP+'w'+wi,say:W[0],q:'「'+W[0]+'」在这里是什么意思？',qen:'What does 「'+W[0]+'」 mean here?',right:W[2],wrong:rdPick3(L1_WORDS.map(function(x){return x[2];}),[W[2]],2,p),line:W[3]};}
  else{var c=lines.filter(function(L){return RD_SPE[L.sp]&&L.zh.length>=5;}),L2=c[p%c.length];
    var nm=function(sp){return sp+' '+RD_SPE[sp];};
    q={say:L2.zh,q:'谁说的：「'+L2.zh+'」',qen:'Who said this? ('+L2.en+')',right:nm(L2.sp),wrong:rdPick3(Object.keys(RD_SPE).map(nm),[nm(L2.sp)],2,p),line:L2.n};}
  var at=p%3,opts=q.wrong.slice();opts.splice(at,0,q.right);q.opts=opts;q.ans=at;return q;
}
function rdQuizHtml(p,last){
  var q=rdQ(p),pk=rdPicked[p],answered=pk!=null,h='<div class="rd-quiz"><div class="rd-qk">⚡ 小测验 <span>Quick check</span></div>'
    +'<div class="rd-q" data-en="'+escAttr(q.qen)+'">'+esc(q.q)+'</div><div class="rd-opts">';
  q.opts.forEach(function(o,i){h+='<button type="button" class="rd-opt'+(answered?(i===q.ans?' ok':(i===pk?' no':' dim')):'')+'"'+(answered?' disabled':'')+' onclick="rdPick('+p+','+i+')">'+esc(o)+'</button>';});
  h+='</div>';
  if(answered){h+='<div class="rd-fb '+(pk===q.ans?'ok':'no')+'">'+(pk===q.ans?'🎉 答对了！ <span>Correct!</span>':'💡 答案 <span>Answer</span>：'+esc(q.opts[q.ans]))+'</div>';
    h+=last?'<button type="button" class="pbtn" onclick="rdFinish()">🎉 读完了！练单词 <span>Practise words</span> →</button>'
           :'<button type="button" class="pbtn" onclick="rdGo('+(p+1)+')">下一段 <span>Next part</span> →</button>';}
  else h+='<button type="button" class="rd-skip" onclick="rdPick('+p+',-1)">跳过 Skip</button>';
  return h+'</div>';
}
function rdPick(p,i){if(rdPicked[p]!=null)return;rdPicked[p]=i;var q=rdQ(p);
  if(i===q.ans){if(typeof fxJudge==='function')fxJudge(true);var d=prToday();d.xp+=5;S.xp=(S.xp||0)+5;speak(q.say);}
  else{if(i>=0&&typeof fxJudge==='function')fxJudge(false);if(q.k){S.mist=S.mist||{};S.mist[q.k]=Date.now();}}
  S.rdDone=Math.max(S.rdDone==null?-1:S.rdDone,p);prBumpStreak();logEv('read',p);save();rdRender();
  setTimeout(function(){var f=document.getElementById('rd-foot');if(f&&f.scrollIntoView)f.scrollIntoView({block:'end',behavior:'smooth'});},30);}
function rdGo(p){shStop();p=Math.max(0,Math.min(p,RD_PAGES.length-1));rdPage=p;S.rdPage=p;save();
  rdShown=p<=(S.rdDone==null?-1:S.rdDone)?99:1;rdRender();window.scrollTo(0,0);
  if(rdShown===1&&rdAuto())speak(rdLines(p)[0].zh);hbRefresh();}
function rdFinish(){S.scriptSeen=true;save();renderHub();goCards();}
function scSay(n){var L=scLine(n);if(L)speak(L.zh);}
function scEn(n){var e=document.getElementById('sc-'+n);if(e)e.classList.toggle('en-on');}
function toggleScriptEn(force){var sc=document.getElementById('s-script');var on=force===undefined?!sc.classList.contains('full-en'):force;sc.classList.toggle('full-en',on);var b=document.getElementById('sc-en-btn');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');}
var scPlayTok=0;
function playScript(){
  var b=document.getElementById('sc-play-btn');
  if(b.classList.contains('on')){scPlayTok++;b.classList.remove('on');b.textContent='▶ 全部朗读 Play all';document.querySelectorAll('.sc-line.playing').forEach(function(x){x.classList.remove('playing');});try{if(audCur)audCur.pause();}catch(e){}return;}
  b.classList.add('on');b.textContent='⏸ 停止 Stop';var tok=++scPlayTok,i=0;
  (function next(){
    document.querySelectorAll('.sc-line.playing').forEach(function(x){x.classList.remove('playing');});
    if(tok!==scPlayTok)return;
    if(i>=SCRIPT.length){b.classList.remove('on');b.textContent='▶ 全部朗读 Play all';return;}
    var L=SCRIPT[i++],el=document.getElementById('sc-'+L.n);
    if(el){el.classList.add('playing');el.scrollIntoView({block:'center',behavior:'smooth'});}
    speak(L.zh);
    var wait=900+L.zh.length*230;
    setTimeout(function(){waitAudio(tok,next);},wait);
  })();
}
function waitAudio(tok,cb){if(tok!==scPlayTok)return;if(audCur&&!audCur.paused&&!audCur.ended){setTimeout(function(){waitAudio(tok,cb);},200);return;}cb();}


// Spaced repetition on the Ebbinghaus forgetting curve: 9 review stops (box 1–9).
// Right on the first try → next stop; wrong → back two stops (at least stop 1). Past the 7-day stop = mastered.
var PR_INT=[0,5*60e3,30*60e3,12*36e5,864e5,2*864e5,4*864e5,7*864e5,15*864e5,30*864e5];
var PR_MAX=9,PR_MASTER=7;
var PR_STOPS=['5 分钟','30 分钟','12 小时','1 天','2 天','4 天','7 天','15 天','30 天'],PR_STOPS_EN=['5 min','30 min','12 h','1 day','2 days','4 days','7 days','15 days','30 days'];
function prDaily(){return S.prDaily||10;}
function prSrsMigrate(){if(S.srsV===2)return;var map={1:2,2:4,3:5,4:7,5:8},r=S.srs||{};Object.keys(r).forEach(function(k){if(r[k]&&r[k].b)r[k].b=map[r[k].b]||r[k].b;});S.srsV=2;}
function prWhen(t){var d=t-Date.now();if(d<=0)return '现在 now';var m=Math.round(d/6e4);if(m<60)return m+' 分钟后 in '+m+' min';var h=Math.round(d/36e5);if(h<24)return h+' 小时后 in '+h+' h';var dd=Math.round(d/864e5);return dd+' 天后 in '+dd+' d';}
function prNextDue(items){var r=srs(),t=0;items.forEach(function(x){var c=r[x.k];if(c&&c.b>=1&&c.due>Date.now()&&(!t||c.due<t))t=c.due;});return t;}
var prDeck='tyler',prRound=null;
function prItems(){
  var out=[];
  [1,2,3].forEach(function(n){var W,Pt,SC,kp=n===1?'':'c'+n;
    if(n===1){W=C1?C1.L1_WORDS:L1_WORDS;Pt=C1?C1.L1_PATS:L1_PATS;SC=C1?C1.SCRIPT:SCRIPT;}else{if(!COURSES[n])return;W=COURSES[n].words;Pt=COURSES[n].pats;SC=COURSES[n].script;}
    var ex=function(ln){if(n===COURSE)return null;var L=SC[ln-1];return L?{zh:L.zh,en:L.en,plain:1}:null;};
    W.forEach(function(w,i){out.push({k:kp+'w'+i,t:'w',core:n,zh:w[0],py:w[1],en:w[2],line:n===COURSE?w[3]:0,ex:ex(w[3])});});
    Pt.forEach(function(p,i){out.push({k:kp+'p'+i,t:'p',core:n,zh:p[0],py:'',en:p[1],line:n===COURSE?p[2]:0,ex:ex(p[2]),frags:p[3]});});});
  vidItems().forEach(function(x){if(!out.some(function(y){return y.zh===x.zh;}))out.push(x);});
  (window.SITE_WORDS||[]).forEach(function(w,i){out.push({k:'pw'+i,t:'s',zh:w[0],py:w[1],en:w[2],line:0});});
  vocabSaved().forEach(function(w){if(out.some(function(x){return x.zh===w;}))return;var e=getEntry(w);if(e)out.push({k:'v:'+w,t:'v',zh:w,py:e.py,en:e.en,line:0});});
  return out;
}
function prMistakes(){var m=S.mist||{};return prItems().filter(function(x){return m[x.k];});}
function prDeckItems(){var a=prItems();if(prDeck==='m')return prMistakes();if(prDeck==='tyler')return a.filter(function(x){return x.core===1;});if(prDeck.indexOf('core')===0){var cn=+prDeck.slice(4);return a.filter(function(x){return x.core===cn;});}if(prDeck.indexOf('vid:')===0){var id=prDeck.slice(4);return a.filter(function(x){return x.vid===id;});}if(prDeck==='plat')return a.filter(function(x){return x.t==='s';});return a.filter(function(x){return prDeck==='all'?(x.t!=='v'&&x.t!=='s'):prDeck===x.t;});}
function srs(){return S.srs||(S.srs={});}
function todayStr(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function prToday(){if(!S.prDay||S.prDay.d!==todayStr())S.prDay={d:todayStr(),xp:0,nNew:0,nRev:0};return S.prDay;}
function dayStr(off){var d=new Date(Date.now()-off*864e5);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function prFreeze(){return S.freeze==null?1:S.freeze;}
function prStreak(){var st=S.prStreak;if(!st)return 0;if(st.d===dayStr(0)||st.d===dayStr(1))return st.n;if(st.d===dayStr(2)&&prFreeze()>0)return st.n;return 0;}
function prBumpStreak(){var st=S.prStreak||{d:'',n:0},t=dayStr(0);if(st.d===t)return;
  if(st.d===dayStr(1))st.n++;
  else if(st.d===dayStr(2)&&prFreeze()>0){S.freeze=prFreeze()-1;st.n++;setTimeout(function(){toast('🧊 用了一次连续保护，连续天数保住了！','Used one streak protection; your streak is saved!');},400);}
  else st.n=1;
  st.d=t;S.prStreak=st;S.prBest=Math.max(S.prBest||0,st.n);if(st.n%7===0&&prFreeze()<2)S.freeze=prFreeze()+1;}
function prLearnedCount(){var n=0,r=srs();prItems().forEach(function(x){if(x.t!=='v'&&r[x.k]&&r[x.k].b>=1)n++;});return n;}
function prDueList(items){var r=srs(),now=Date.now();return items.filter(function(x){return r[x.k]&&r[x.k].b>=1&&r[x.k].due<=now;}).sort(function(a,b){return r[a.k].due-r[b.k].due;});}
function goCards(){
  setLvBadge(0);
  prHome();show('s-cards');
}
// Each video post is a word book; students pick which one to study.
function prDecks(){var decks=[['tyler','我的新形象有没有很惊艳','铁蛋儿 Tyler',0]],nm=prMistakes().length;[2,3].forEach(function(n){if(COURSES[n])decks.push(['core'+n,COURSES[n].title,COURSES[n].creator,n-1]);});
  vidList().forEach(function(v,i){if(v.words&&v.words.length)decks.push(['vid:'+v.id,v.title||('练习视频 '+(i+1)),v.creator||('Practice video '+(i+1)),i+1]);});
  if(decks.length>1)decks.push(['all','全部视频','All videos',-1]);
  decks.push(['plat','小红书常用词','Xiaohongshu platform words',-4]);
  if(vocabSaved().length)decks.push(['v','我的生词','My words',-2]);
  if(nm)decks.push(['m','错题本','Mistakes',-3]);return decks;}
var BOOK_C=[['#9F5E25','#F8ECE1'],['#3F666C','#E8F0F1'],['#436139','#E7EFE4'],['#8C5A66','#F6EFEA'],['#CA5C31','#F6EFEA']];
function bookColor(d){return d[3]>=0?BOOK_C[d[3]%BOOK_C.length]:d[3]===-1?['#5B3615','#F6E7DA']:d[3]===-2?['#436139','#E7EFE4']:d[3]===-4?['#3F666C','#E8F0F1']:['#CA5C31','#F6EFEA'];}
function bookCover(d,big){var c=bookColor(d)[0],icn=d[3]===-2?'search':d[3]===-3?'cards':d[3]===-4?'cloud':d[3]===-1?'window':'film';
  return '<div class="wb-cover'+(big?'':' sm')+'" style="background:'+c+'">'+(d[3]>=0?'<span class="wb-ct">'+esc(d[1])+'</span><span class="wb-cb">'+ico('play',14)+(d[3]===0?'视频 1':'视频 '+(d[3]+1))+'</span>':ico(icn,big?26:22,1.7)+'<small>'+esc(d[1])+'</small>')+'</div>';}
function deckStats(items){var r=srs(),now=Date.now(),o={tot:items.length,learning:0,mastered:0,fresh:0,due:0};
  items.forEach(function(x){var c=r[x.k];if(!c||!c.b)o.fresh++;else{if(c.b>=PR_MASTER)o.mastered++;else o.learning++;if(c.due<=now)o.due++;}});return o;}
var WB_C={all:['#9F5E25','#F8ECE1'],w:['#9F5E25','#F8ECE1'],p:['#3F666C','#E8F0F1'],v:['#436139','#E7EFE4'],m:['#CA5C31','#F6EFEA']};
function prHome(){
  document.getElementById('pr-play').hidden=true;document.getElementById('pr-end').hidden=true;document.getElementById('pr-home').hidden=false;
  document.getElementById('wb').innerHTML=wbHtml();document.getElementById('pr-browse').hidden=true;document.getElementById('pr-finish').innerHTML='';scheduleWrap();
}
function wbHtml(noList){
  var decks=prDecks(),has=function(k){return decks.some(function(d){return d[0]===k;});};if(S.book&&has(S.book))prDeck=S.book;if(!has(prDeck))prDeck='tyler';
  var d=decks.filter(function(x){return x[0]===prDeck;})[0],items=prDeckItems(),st=deckStats(items),xp=prToday().xp,g=goalXP();
  var col=bookColor(d);
  var h='<div class="wb-today"><div class="wb-tx"><b>'+Math.min(xp,g)+'</b> / '+g+' 颗星 <span>今日目标 · Daily goal</span></div><span class="wb-streak">🔥 '+prStreak()+' 天 <i>days</i></span></div>'
    +'<div class="wb-bar"><i style="width:'+Math.min(100,Math.round(xp/g*100))+'%"></i></div>'
    +'<div class="wb-book">'+olPeekHtml()+'<div class="wb-top">'+bookCover(d,true)
    +'<div class="wb-info"><div class="wb-name"><b>'+esc(d[1])+'</b><button type="button" class="wb-change" onclick="wbPick()">更换 <span>Change</span></button></div><div class="wb-en">'+esc(d[2])+(d[3]>=0?' · '+st.tot+' 个词和句式':'')+'</div>'
    +'<div class="wb-pbar"><i style="width:'+(st.tot?Math.round(st.mastered/st.tot*100):0)+'%;background:'+col[0]+'"></i><i style="width:'+(st.tot?Math.round(st.learning/st.tot*100):0)+'%;background:'+col[0]+';opacity:.35"></i></div>'
    +'<div class="wb-cnt">学习中 '+st.learning+' · 已掌握 '+st.mastered+' · 未学 '+st.fresh+' / '+st.tot+'<span>Learning · Mastered · New</span></div></div></div>'
    +(function(){var td=prToday(),nl=prNewLeft(items),dn=td.nNew||0,goal=Math.min(prDaily(),dn+nl),left=nl+st.due,nx=prNextDue(items);
      return '<div class="wb-plan"><div class="wb-plan-h">今日计划 <span>Today\u0027s plan</span><button type="button" onclick="wbCurve()">复习计划 Review plan ›</button></div>'
      +'<div class="wb-nums"><button type="button" onclick="browseCards()"><b>'+dn+'<small>/'+goal+'</small></b><span>今日新词 ›<i>New today</i></span></button><button type="button" onclick="browseCards()"><b>'+st.due+'</b><span>待复习 ›<i>Due now</i></span></button>'
      +'<button type="button" class="pbtn wb-go'+(left?'':' done')+'" onclick="wbStart()"'+(items.length?'':' disabled')+'>'+(left?'开始学习<span>Start</span>':'今日完成 ✓<span>Extra practice</span>')+'</button></div>'
      +(!left&&nx?'<div class="wb-nexthint">下次复习 Next review：'+prWhen(nx)+'</div>':'')+'</div>';})()+'</div>'
    +(noList?'':'<div class="wb-list">'
    +'<button type="button" onclick="browseCards()">'+ico('book',20)+'<span>单词列表 <i>Word list</i></span><em>›</em></button>'
    +'<button type="button" onclick="wbStats()">'+ico('steps',20)+'<span>进度统计 <i>Progress</i></span><em>›</em></button>'+'<button type="button" onclick="wbCurve()">'+ico('clock',20)+'<span>复习计划 <i>Review plan</i></span><em>›</em></button>'
    +'<button type="button" onclick="wbSettings()">'+ico('tiles',20)+'<span>学习设置 <i>Settings</i></span><em>'+(prStyle()==='card'?'卡片 Cards':'测验 Quiz')+' ›</em></button></div>');
  return h;
}
function wbOpen(h){document.getElementById('wb-panel').innerHTML='<div class="wb-grab"></div>'+h;document.getElementById('wb-sheet').hidden=false;}
function wbClose(){document.getElementById('wb-sheet').hidden=true;}
function wbPick(){var old=prDeck,cur=prDeck;
  var h='<div class="wb-ph">选择词书 <span>Choose a video to study</span></div><div class="wb-shelf">'+prDecks().map(function(d){prDeck=d[0];var st=deckStats(prDeckItems());prDeck=old;
    var pct=st.tot?Math.round((st.mastered+st.learning)/st.tot*100):0;
    return '<button type="button" class="wb-bk'+(d[0]===cur?' on':'')+'" onclick="wbChoose(\''+d[0]+'\')">'+bookCover(d,false)+'<b>'+esc(d[1])+'</b><span>'+esc(d[2])+'</span><div class="wb-pbar"><i style="width:'+pct+'%;background:'+bookColor(d)[0]+'"></i></div><em>'+st.tot+' 个 · 已学 '+pct+'%</em></button>';}).join('')+'</div>';
  wbOpen(h);}
function wbChoose(k){prDeck=k;S.book=k;save();wbClose();wbRefresh();}
function wbRefresh(){var c=(document.querySelector('.screen.on')||{}).id;if(c==='s-prac')renderPrac();else prHome();}
function wbStart(){var c=(document.querySelector('.screen.on')||{}).id;if(c!=='s-cards'){setLvBadge(0);prHome();show('s-cards');}startRound();}
function wbStats(){var days=[],mx=1;for(var i=6;i>=0;i--){var dt=new Date(Date.now()-i*864e5),k=ymd(dt),h=(S.hist||{})[k]||{xp:0,w:0};days.push([['日','一','二','三','四','五','六'][dt.getDay()],h.xp||0,h.w||0]);mx=Math.max(mx,h.xp||0);}
  var all=deckStats(prItems().filter(function(x){return x.t!=='v';}));
  wbOpen('<div class="wb-ph">进度统计 <span>Progress</span></div><div class="wb-chart">'+days.map(function(d){return '<div><i style="height:'+Math.max(4,Math.round(d[1]/mx*90))+'px"></i><b>'+d[1]+'</b><span>'+d[0]+'</span></div>';}).join('')+'</div><div class="wb-cap">最近 7 天获得的星星 · Stars earned in the last 7 days</div>'
    +'<div class="wb-sum"><div><b>'+all.mastered+'</b><span>已掌握 Mastered</span></div><div><b>'+all.learning+'</b><span>学习中 Learning</span></div><div><b>'+all.fresh+'</b><span>未学 New</span></div><div><b>'+(S.prBest||0)+'</b><span>最长连续 Best streak</span></div></div>');}
function wbCurve(){var items=prDeckItems(),r=srs(),now=Date.now(),fc=[];
  for(var i=0;i<7;i++){var st=new Date();st.setHours(0,0,0,0);var t0=st.getTime()+i*864e5,t1=t0+864e5,n=0;items.forEach(function(x){var c=r[x.k];if(c&&c.b&&((i===0&&c.due<t1)||(c.due>=t0&&c.due<t1)))n++;});fc.push(n);}
  var mx=Math.max(1,Math.max.apply(null,fc)),dn=['今天','明天','后天'];
  wbOpen('<div class="wb-ph">复习计划 <span>Review plan</span></div><div class="cv-txt">复习时间按照艾宾浩斯遗忘曲线安排。<span class="en-auto">Review times are set according to the Ebbinghaus forgetting curve.</span></div>'
    +'<div class="gm-opt-l">未来 7 天要复习的词 <span>Words to review in the next 7 days</span></div><div class="wb-chart">'+fc.map(function(n,i){var dt=new Date(now+i*864e5);return '<div><i style="height:'+Math.max(4,Math.round(n/mx*80))+'px"></i><b>'+n+'</b><span>'+(dn[i]||(dt.getMonth()+1)+'/'+dt.getDate())+'</span></div>';}).join('')+'</div>'
    +'<button type="button" class="pbtn" style="margin-top:14px" onclick="wbClose()">好 <span>Done</span></button>');}
function prStyle(){return S.prStyle||'quiz';}
function prNewPer(){return S.prNew||3;}
function goalXP(){return S.goalXP||30;}
function wbSet(k,v){S[k]=v;save();wbSettings();wbRefresh();goalTile();}
function wbSettings(){var seg=function(k,cur,opts){return '<div class="gm-seg">'+opts.map(function(o){return '<button type="button" class="'+(cur===o[0]?'on':'')+'" onclick="wbSet(\''+k+'\','+JSON.stringify(o[0]).replace(/"/g,'&quot;')+')">'+o[1]+'<span>'+o[2]+'</span></button>';}).join('')+'</div>';};
  wbOpen('<div class="wb-ph">学习设置 <span>Settings</span></div>'
    +'<div class="gm-opt-l">练习方式 <span>How to practise</span></div>'+seg('prStyle',prStyle(),[['quiz','测验','Quiz: choose, type, build'],['card','卡片','Cards: rate yourself']])
    +'<div class="gm-opt-l">每天新词 <span>New words per day</span></div>'+seg('prDaily',prDaily(),[[5,'5',''],[10,'10',''],[15,'15',''],[20,'20','']])+'<div class="gm-opt-l">每组新词 <span>New words per round</span></div>'+seg('prNew',prNewPer(),[[2,'2',''],[3,'3',''],[5,'5','']])
    +'<div class="gm-opt-l">每天要收集的星星 <span>Daily star goal</span></div>'+seg('goalXP',goalXP(),[[20,'20 颗星','轻松 Easy'],[30,'30 颗星','一般 Regular'],[50,'50 颗星','认真 Serious']])
    +'<button type="button" class="pbtn" style="margin-top:14px" onclick="wbClose()">好 <span>Done</span></button>');}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function prSortDue(list){var r=srs();return list.sort(function(a,b){return (r[a.k].b-r[b.k].b)||(r[a.k].due-r[b.k].due);});}
function prNewLeft(items){var r=srs(),fresh=items.filter(function(x){return !r[x.k]||!r[x.k].b;}).length,d=prToday();return Math.max(0,Math.min(fresh,prDaily()-(d.nNew||0)));}
function startRound(){
  var items=prDeckItems();if(!items.length)return;
  var show3=function(){document.getElementById('pr-home').hidden=true;document.getElementById('pr-end').hidden=true;document.getElementById('pr-play').hidden=false;prNext();};
  var mk=function(q){prRound={q:q,i:0,ok:0,tries:0,combo:0,xp:0,seen:{},wrong:{}};show3();};
  if(prDeck==='m'){mk(shuffle(items.slice()).slice(0,10).map(function(x){return {x:x,mode:prStyle()==='card'?'flash':prMode(x,false,1)};}));return;}
  // today's plan (Ebbinghaus): everything that is due first, then today's new words
  var r=srs(),due=prSortDue(prDueList(items)).slice(0,8),newLeft=prNewLeft(items);
  var nNew=Math.min(newLeft,prNewPer(),due.length>=6?1:due.length>=3?2:prNewPer());
  var fresh=items.filter(function(x){return !r[x.k]||!r[x.k].b;}).slice(0,nNew);
  var extra=[];
  if(!due.length&&!fresh.length){ // plan done: extra practice on the weakest words (does not move them along the curve)
    extra=items.filter(function(x){return r[x.k]&&r[x.k].b;}).sort(function(a,b){return r[a.k].b-r[b.k].b;}).slice(0,8);
    if(!extra.length)extra=shuffle(items.slice()).slice(0,6);}
  if(prStyle()==='card'){mk(shuffle(due.map(function(x){return {x:x,mode:'flash'};}).concat(extra.map(function(x){return {x:x,mode:'flash',extra:1};}))).concat(fresh.map(function(x){return {x:x,mode:'flash',isNew:1};})));return;}
  var order=shuffle(due.map(function(x){return {x:x,mode:prMode(x,false)};}).concat(extra.map(function(x){return {x:x,mode:prMode(x,false),extra:1};})));
  // each new word: the card, then one quick check. Other ways of testing come on later review days.
  fresh.forEach(function(x,i){var at=Math.min(order.length,i*3);order.splice(at,0,{x:x,mode:'intro'},{x:x,mode:prMode(x,true)});});
  mk(order);
}
var PR_TONE={a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù',ü:'ǖǘǚǜ'};
function prHasTone(py){return /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(py||'');}
function prToneVariants(py){var out=[],seen={};seen[py]=1;var pos=[];
  for(var i=0;i<py.length;i++){for(var v in PR_TONE){var j=PR_TONE[v].indexOf(py[i]);if(j>=0)pos.push([i,v,j]);}}
  for(var t=0;t<40&&out.length<3&&pos.length;t++){var p=pos[Math.floor(Math.random()*pos.length)],nt=Math.floor(Math.random()*5),ch=nt===4?p[1]:PR_TONE[p[1]][nt];
    var q=py.slice(0,p[0])+ch+py.slice(p[0]+1);if(Math.random()<.35&&pos.length>1){var p2=pos[Math.floor(Math.random()*pos.length)];if(p2[0]!==p[0]){var n2=Math.floor(Math.random()*4);q=q.slice(0,p2[0])+PR_TONE[p2[1]][n2]+q.slice(p2[0]+1);}}
    if(!seen[q]){seen[q]=1;out.push(q);}}
  return out;}
// Each review tests the word from a different angle; harder angles as it moves along the curve.
function prMode(x,isNew,lvl){
  var rec=srs()[x.k],b=lvl!=null?lvl:(rec&&rec.b)||0,last=rec&&rec.lm;
  var L=lineOf(x),canBuild=L&&prChunks(L.zh,x.t==='p'?null:x.zh).length>=3,inLine=L&&L.zh.indexOf(x.zh)>=0,py=x.t!=='p'&&prHasTone(x.py);
  var n=prStrip(x.zh).length,multi=x.t!=='p'&&n>=2&&n<=6&&!/[A-Za-z0-9]/.test(x.zh),pool=prPool(x).length>=4;
  var m;
  if(x.t==='p'){m=isNew?['pat2en']:b<=2?['pat2en','en2pat']:['patcloze','en2pat',canBuild&&'build',canBuild&&'build'];}
  else if(isNew)m=['zh2en','listen','tf',py&&'py'];
  else if(b<=2)m=['zh2en','listen','listen2en','tf',py&&'py',pool&&'match4'];
  else if(b<=4)m=['en2zh',py&&'py2zh',inLine&&'cloze',py&&'py','listen2en',pool&&'match4'];
  else m=['dict',multi&&'chars',canBuild&&'build','en2zh',inLine&&'cloze'];
  m=m.filter(Boolean);if(m.length>1)m=m.filter(function(a){return a!==last;});
  return m[Math.floor(Math.random()*m.length)];
}
function prPool(x){var a=prItems().filter(function(y){return y.t===(x.t==='v'?'w':x.t)||(x.t==='w'&&y.t==='v');});if(a.length<4)a=prItems();return a;}
function prOpts(x,field){
  var pool=shuffle(prPool(x).filter(function(y){return y.k!==x.k&&y[field]!==x[field];}));
  var seen={},opts=[x[field]];seen[x[field]]=1;
  for(var i=0;i<pool.length&&opts.length<4;i++){if(!seen[pool[i][field]]){seen[pool[i][field]]=1;opts.push(pool[i][field]);}}
  return shuffle(opts);
}
function prSay(x){if(x.t==='p'){var L=lineOf(x);if(L)speak(L.zh);}else speak(x.zh);}
function blankLine(L,parts){
  var zh=L.zh,from=0,h='';
  parts.forEach(function(f){var i=zh.indexOf(f,from);if(i<0)return;h+=esc(zh.slice(from,i))+'<span class="pr-blank">'+(f.length>1?'＿＿':'＿')+'</span>';from=i+f.length;});
  return h+esc(zh.slice(from));
}
function prNext(){
  var R=prRound;if(!R)return;
  document.getElementById('pr-fill').style.width=Math.round(R.i/R.q.length*100)+'%';
  document.getElementById('pr-combo').textContent=R.combo>=2?'🔥×'+R.combo:'';
  if(R.i>=R.q.length){prEnd();return;}
  prSheetOff();var it=R.q[R.i],x=it.x,box=document.getElementById('pr-q'),h='';
  if(it.mode==='flash'){fcShow(it);return;}
  if(it.mode==='intro'){
    var L=lineOf(x);
    h='<div class="pr-new">新'+(x.t==='p'?'句式':'词')+' <span>'+(x.t==='p'?'New pattern':'New word')+'</span></div>'
     +'<div class="cd-card pr-card"><button type="button" class="cd-say" aria-label="听 Listen" onclick="prSay(prRound.q[prRound.i].x)">🔊</button>'
     +'<div class="cd-w'+(x.t==='p'?' pat':'')+'">'+esc(x.zh)+'</div>'+(x.py?'<div class="cd-py">'+esc(x.py)+'</div>':'')+'<div class="cd-en">'+esc(x.en)+'</div>'
     +(L?'<div class="cd-ex"><div class="sc-zh">'+lineMk(L)+' <button type="button" class="sc-btn" onclick="speak(lineOf(prRound.q[prRound.i].x).zh)">🔊</button></div><div class="sc-en">'+esc(L.en)+'</div></div>':'')
     +'</div><button type="button" class="pbtn" style="margin-top:14px" onclick="prRound.i++;prNext()">知道了 Got it →</button>';
    box.innerHTML=h;scheduleWrap();setTimeout(function(){prSay(x);},150);return;
  }
  var prompt='',ask='',field='',auto=false;
  if(it.mode==='listen2en'){ask='听一听，选出意思 · Listen and choose the meaning';prompt='<button type="button" class="pr-big-say" onclick="prSay(prRound.q[prRound.i].x)">🔊</button>';field='en';auto=true;}
  else if(it.mode==='py2zh'){ask='看拼音，选出汉字 · Read the pinyin, choose the word';prompt='<div class="cd-w pr-pyq">'+esc(x.py)+'</div>';field='zh';}
  else if(it.mode==='zh2en'){ask='选出意思 · Choose the meaning';prompt='<div class="cd-w">'+esc(x.zh)+'</div>';field='en';auto=true;}
  else if(it.mode==='listen'){ask='听一听，选出你听到的词 · Listen and choose the word';prompt='<button type="button" class="pr-big-say" onclick="prSay(prRound.q[prRound.i].x)">🔊</button>';field='zh';auto=true;}
  else if(it.mode==='en2zh'){ask='选出对应的中文 · Choose the Chinese';prompt='<div class="cd-en pr-en-big">'+esc(x.en)+'</div>';field='zh';}
  else if(it.mode==='cloze'){var L=lineOf(x);ask='视频里的这句话少了哪个词？ · Which word is missing from this line?';prompt='<div class="pr-line">'+blankLine(L,[x.zh])+'</div><div class="sc-en">'+esc(L.en)+'</div>';field='zh';}
  else if(it.mode==='pat2en'){ask='这个句式是什么意思？ · What does this pattern mean?';prompt='<div class="cd-w pat">'+esc(x.zh)+'</div>';field='en';}
  else if(it.mode==='patcloze'){var L2=lineOf(x);ask='视频里的这句话用了哪个句式？ · Which pattern fits this line?';prompt='<div class="pr-line">'+blankLine(L2,x.frags)+'</div><div class="sc-en">'+esc(L2.en)+'</div>';field='zh';}
  else if(it.mode==='en2pat'){ask='哪个句式是这个意思？ · Which pattern means this?';prompt='<div class="cd-en pr-en-big">'+esc(x.en)+'</div>';field='zh';}
  if(it.mode==='py'){var vs=prToneVariants(x.py);if(vs.length<2){vs=prOpts(x,'py').filter(function(o){return o!==x.py;});}
    it.field='py';it.opts=shuffle([x.py].concat(vs.slice(0,3)));
    box.innerHTML='<div class="pr-ask">选出正确的拼音和声调 · Choose the right pinyin and tones</div><div class="pr-prompt"><div class="cd-w">'+esc(x.zh)+'</div></div><div class="pr-opts">'+it.opts.map(function(o,k){return '<button type="button" class="pr-opt pr-py" onclick="prAnswer('+k+')">'+esc(o)+'</button>';}).join('')+'</div><div id="pr-fb"></div>';scheduleWrap();return;}
  if(it.mode==='tf'){var right=Math.random()<.5,cand=right?x.en:(prOpts(x,'en').filter(function(o){return o!==x.en;})[0]||x.en);if(cand===x.en)right=true;it.truth=right;
    box.innerHTML='<div class="pr-ask">这个意思对吗？ · Does it mean this?</div><div class="pr-prompt"><div class="cd-w">'+esc(x.zh)+'</div><div class="pr-tf-en">= '+esc(cand)+'</div></div>'
      +'<div class="pr-opts"><button type="button" class="pr-opt pr-tf ok-b" onclick="prTF(true)">✓ 对 <span>Yes</span></button><button type="button" class="pr-opt pr-tf no-b" onclick="prTF(false)">✗ 不对 <span>No</span></button></div><div id="pr-fb"></div>';
    scheduleWrap();setTimeout(function(){prSay(x);},200);return;}
  if(it.mode==='chars'){var tg=prStrip(x.zh),cs=tg.split(''),pool2=[];prItems().forEach(function(y){prStrip(y.zh).split('').forEach(function(c){if(tg.indexOf(c)<0&&pool2.indexOf(c)<0&&!/[A-Za-z0-9]/.test(c))pool2.push(c);});});
    it.target=tg;it.need=cs.length;it.pick=[];it.tiles=shuffle(cs.concat(shuffle(pool2).slice(0,Math.min(4,Math.max(2,cs.length)))));
    box.innerHTML='<div class="pr-ask">按顺序点出这个词的汉字 · Tap the characters in order</div><div class="pr-prompt"><div class="bd-en">'+esc(x.en)+'</div><button type="button" class="sc-btn" onclick="prSay(prRound.q[prRound.i].x)">🔊</button></div>'
      +'<div class="bd-ans" id="bd-ans"></div><div class="bd-bank" id="bd-bank"></div><button type="button" class="pbtn" id="bd-chk" disabled onclick="bdCheck()">检查 <span>Check</span></button><div id="pr-fb"></div>';
    bdRender();setTimeout(function(){prSay(x);},200);return;}
  if(it.mode==='match4'){var others=shuffle(prPool(x).filter(function(y){return y.k!==x.k&&y.en!==x.en&&y.zh!==x.zh;})),grp=[x];
    for(var oi=0;oi<others.length&&grp.length<4;oi++){if(!grp.some(function(g){return g.en===others[oi].en||g.zh===others[oi].zh;}))grp.push(others[oi]);}
    it.grp=grp;it.L=shuffle(grp.map(function(g,i){return i;}));it.R=shuffle(grp.map(function(g,i){return i;}));it.sel=-1;it.err=0;it.got={};
    box.innerHTML='<div class="pr-ask">把词和意思配对 · Match each word to its meaning</div><div class="mt4"><div class="mt4-c" id="mt4-l"></div><div class="mt4-c en" id="mt4-r"></div></div><div id="pr-fb"></div>';mt4Render();return;}
  if(it.mode==='build'){var Lb=lineOf(x);it.target=prStrip(Lb.zh);it.say=Lb.zh;it.pick=[];
    var ch=prChunks(Lb.zh,x.t==='p'?null:x.zh),sh=ch.slice();for(var t=0;t<6&&sh.join('')===ch.join('');t++)shuffle(sh);it.tiles=sh;
    box.innerHTML='<div class="pr-ask">把词块排成视频里的这句话 · Put the pieces in order</div><div class="pr-prompt"><div class="bd-en">'+esc(Lb.en)+'</div><button type="button" class="sc-btn" onclick="speak(prRound.q[prRound.i].say)">🔊</button></div>'
      +'<div class="bd-ans" id="bd-ans"></div><div class="bd-bank" id="bd-bank"></div><button type="button" class="pbtn" id="bd-chk" disabled onclick="bdCheck()">检查 <span>Check</span></button><div id="pr-fb"></div>';
    bdRender();return;}
  if(it.mode==='dict'){var Ld=lineOf(x),inL=Ld&&Ld.zh.indexOf(x.zh)>=0;it.say=inL?Ld.zh:x.zh;
    box.innerHTML='<div class="pr-ask">'+(inL?'听这句话，写出空着的词 · Listen and type the missing word':'听一听，写出这个词 · Listen and type the word')+'</div>'
      +'<div class="pr-prompt"><button type="button" class="pr-big-say" onclick="speak(prRound.q[prRound.i].say)">🔊</button>'+(inL?'<div class="pr-line" style="margin-top:10px">'+blankLine(Ld,[x.zh])+'</div>':'')+'</div>'
      +'<div class="dc-row"><input id="dc-in" class="dc-in" lang="zh-CN" autocomplete="off" autocorrect="off" placeholder="用中文打字 Type in Chinese" onkeydown="if(event.key===\'Enter\')dcCheck()"><button type="button" class="pbtn" onclick="dcCheck()">检查</button></div>'
      +'<div class="dc-more"><button type="button" onclick="this.textContent=prRound.q[prRound.i].x.py||\'—\'">💡 看拼音 Pinyin hint</button><button type="button" onclick="dcGiveUp()">不会写 Show answer</button></div><div id="pr-fb"></div>';
    setTimeout(function(){speak(it.say);},200);return;}
  var opts=prOpts(x,field);it.field=field;it.opts=opts;
  h='<div class="pr-ask">'+ask+'</div><div class="pr-prompt">'+prompt+'</div><div class="pr-opts'+(field==='en'?' en':'')+'">'
    +opts.map(function(o,k){return '<button type="button" class="pr-opt" onclick="prAnswer('+k+')">'+esc(o)+'</button>';}).join('')+'</div><div id="pr-fb"></div>';
  box.innerHTML=h;scheduleWrap();
  if(auto)setTimeout(function(){prSay(x);},200);
}
function prTF(v){var it=prRound.q[prRound.i];if(it.done)return;var ok=v===it.truth;document.querySelectorAll('.pr-tf').forEach(function(b,j){b.disabled=true;if((j===0)===it.truth)b.classList.add('ok');else if((j===0)===v)b.classList.add('no');});prResult(ok);}
function mt4Render(){var it=prRound.q[prRound.i],g=it.grp;
  document.getElementById('mt4-l').innerHTML=it.L.map(function(i){return '<button type="button" class="mt4-b'+(it.got[i]?' done':'')+(it.sel===i?' sel':'')+'"'+(it.got[i]?' disabled':'')+' onclick="mt4L('+i+')">'+esc(g[i].zh)+'</button>';}).join('');
  document.getElementById('mt4-r').innerHTML=it.R.map(function(i){return '<button type="button" class="mt4-b'+(it.got[i]?' done':'')+'"'+(it.got[i]?' disabled':'')+' onclick="mt4R('+i+',this)">'+esc(g[i].en)+'</button>';}).join('');}
function mt4L(i){var it=prRound.q[prRound.i];if(it.done)return;it.sel=i;if(hasRec(it.grp[i].zh))speak(it.grp[i].zh);mt4Render();}
function mt4R(i,el){var it=prRound.q[prRound.i];if(it.done||it.sel<0)return;
  if(i===it.sel){it.got[i]=1;it.sel=-1;mt4Render();if(Object.keys(it.got).length===it.grp.length)prResult(it.err===0);}
  else{it.err++;el.classList.add('no');if(it.sel===0||i===0){}setTimeout(function(){el.classList.remove('no');},450);if(it.err===1)fxJudge(false);}}
function prAnswer(k){
  var R=prRound,it=R.q[R.i],x=it.x;if(it.done)return;it.done=true;
  var ok=it.opts[k]===x[it.field];
  document.querySelectorAll('.pr-opt').forEach(function(b,j){b.disabled=true;if(it.opts[j]===x[it.field])b.classList.add('ok');else if(j===k)b.classList.add('no');});
  prResult(ok);
}
function prGrade(x,ok,first,it){var r=srs(),rec=r[x.k]||{b:0,due:0},b0=rec.b||0,d=prToday();
  if(it&&it.extra){if(!ok){rec.b=b0<=3?1:b0-2;rec.due=Date.now()+PR_INT[rec.b];}}
  else if(ok){if(first){rec.b=Math.min(PR_MAX,b0+1);if(b0>=1){d.nRev=(d.nRev||0)+1;}}else if(!rec.b)rec.b=1;rec.due=Date.now()+PR_INT[rec.b];}
  else{rec.b=b0<=3?1:b0-2;rec.due=Date.now()+PR_INT[rec.b];}
  if(b0<1&&rec.b>=1){d.nNew=(d.nNew||0)+1;dayLearn(x.zh);}
  if(it&&it.mode&&it.mode!=='intro')rec.lm=it.mode;rec.n=(rec.n||0)+1;r[x.k]=rec;return rec;}
function prSheet(h){prSheetOff();var d=document.createElement('div');d.className='pr-sheet';d.id='pr-sheet';d.innerHTML='<div class="ps-in">'+h+'</div>';document.body.appendChild(d);
  requestAnimationFrame(function(){d.classList.add('in');var g=document.getElementById('guide');if(g){g.style.bottom=(d.offsetHeight-6)+'px';g.style.zIndex=72;}});}
function prSheetOff(){var d=document.getElementById('pr-sheet');if(d)d.remove();var g=document.getElementById('guide');if(g){g.style.bottom='';g.style.zIndex='';}}
function prResult(ok){
  var R=prRound,it=R.q[R.i],x=it.x;it.done=true;
  var first=!R.seen[x.k],wasWrong=!!R.wrong[x.k];R.seen[x.k]=1;R.tries++;
  var mist=S.mist||(S.mist={});if(ok&&first&&!wasWrong)delete mist[x.k];else if(!ok)mist[x.k]=Date.now();
  if(ok){R.ok++;R.combo++;var g=10+(R.combo>=3?5:0);R.xp+=g;
    prGrade(x,true,first&&!wasWrong,it);fxJudge(true);if(it.say)speak(it.say);else prSay(x);
    document.getElementById('pr-fb').innerHTML='';
    save();setTimeout(function(){R.i++;prNext();},900);
  } else {R.combo=0;R.wrong[x.k]=1;prGrade(x,false,first,it);save();fxJudge(false);
    var L=lineOf(x);
    prSheet('<small>正确答案 <span>Correct answer</span></small><div class="ps-a"><b>'+esc(it.mode==='build'?lineOf(x).zh:x.zh)+'</b>'+(it.mode==='build'?'':(x.py?' <i>'+esc(x.py)+'</i>':'')+'<em>'+esc(x.en)+'</em>')+'</div>'
      +(L&&it.mode!=='build'?'<div class="ps-ex">'+lineMk(L)+'</div>':'')+'<button type="button" class="pbtn ps-go" onclick="prSheetOff();prRound.i++;prNext()">继续 <span>Continue</span></button>');
    // ask it again later in this round, from an easier angle
    var again={x:x,mode:it.mode};R.q.splice(Math.min(R.q.length,R.i+3),0,again);
    if(it.say)speak(it.say);else prSay(x);scheduleWrap();
  }
}

// flashcards: see the word in its sentence, then rate yourself (不认识 / 模糊 / 认识)
function fcShow(it){var x=it.x,L=lineOf(x),box=document.getElementById('pr-q'),r=srs()[x.k],isNew=!r||!r.b;it.rev=false;
  var ex='';if(L){var zh=L.zh,i=x.t==='p'?-1:zh.indexOf(x.zh);ex=i>=0?esc(zh.slice(0,i))+'<b class="fc-hl">'+esc(x.zh)+'</b>'+esc(zh.slice(i+x.zh.length)):esc(zh);}
  box.innerHTML='<div class="fc-card"><span class="fc-tag'+(isNew?' new':'')+'">'+(isNew?'新词 New':'复习 Review')+'</span>'
    +'<div class="fc-w'+(x.t==='p'?' pat':'')+'">'+esc(x.zh)+'</div><button type="button" class="fc-py" onclick="prSay(prRound.q[prRound.i].x)">'+ico('play',16)+' '+esc(x.py||'')+'</button>'
    +(L?'<div class="fc-ex"><div class="fc-exh">点例句听发音 <span>Tap to hear</span></div><div class="fc-zh" onclick="speak(lineOf(prRound.q[prRound.i].x).zh)">'+ex+'</div><div class="fc-en" id="fc-en">'+esc(L.en||'')+'</div></div>':'')
    +'<button type="button" class="fc-reveal" id="fc-rev" onclick="fcReveal()">点这里看释义 <span>Tap to see the meaning</span></button><div class="fc-mean" id="fc-mean">'+esc(x.en)+'</div></div>'
    +'<div class="fc-btns"><button type="button" onclick="fcRate(0)"><span class="fc-face" style="color:#CA5C31">'+ico('sad',24)+'</span>不认识<i>Don\'t know</i></button><button type="button" onclick="fcRate(1)"><span class="fc-face" style="color:#9F5E25">'+ico('meh',24)+'</span>模糊<i>Not sure</i></button><button type="button" onclick="fcRate(2)"><span class="fc-face" style="color:#436139">'+ico('happy',24)+'</span>认识<i>Know it</i></button></div>';
  setTimeout(function(){prSay(x);},150);}
function fcReveal(){var it=prRound.q[prRound.i];it.rev=true;document.getElementById('fc-mean').classList.add('on');var e=document.getElementById('fc-en');if(e)e.classList.add('on');var b=document.getElementById('fc-rev');if(b)b.style.display='none';}
function fcRate(lv){var R=prRound,it=R.q[R.i],x=it.x;if(it.done)return;it.done=true;
  var mist=S.mist||(S.mist={}),first=!R.seen[x.k]&&!R.wrong[x.k];R.seen[x.k]=1;R.tries++;
  if(lv===2){R.ok++;R.combo++;R.xp+=10;prGrade(x,true,first,it);delete mist[x.k];fxJudge(true);}
  else if(lv===1){R.combo=0;R.xp+=5;var rr=srs(),rc=rr[x.k]||{b:0};rc.b=Math.max(1,rc.b||0);rc.due=Date.now()+PR_INT[1];if(!rr[x.k]){prToday().nNew=(prToday().nNew||0)+1;dayLearn(x.zh);}rc.lm='flash';rr[x.k]=rc;R.q.splice(Math.min(R.q.length,R.i+4),0,{x:x,mode:'flash'});}
  else{R.combo=0;prGrade(x,false,first,it);mist[x.k]=Date.now();R.wrong[x.k]=1;R.q.splice(Math.min(R.q.length,R.i+3),0,{x:x,mode:'flash'});fxJudge(false);}
  save();var wait=it.rev?500:1300;if(!it.rev)fcReveal();setTimeout(function(){R.i++;prNext();},wait);}

// sentence building (tap the pieces in order)
function prStrip(t){return String(t).replace(/[\s，。！？、,.!?…～~“”"「」：:；;（）()—\-]/g,'');}
function prChunks(zh,keep){var t=prStrip(zh);if(/[A-Za-z0-9]/.test(t)||t.length<6)return [];
  var toks=[],i=0;
  while(i<t.length){if(keep&&t.substr(i,keep.length)===keep){toks.push(keep);i+=keep.length;continue;}
    var w=null;for(var L=Math.min(4,t.length-i);L>1;L--){var c=t.substr(i,L);if(keep&&c.indexOf(keep.charAt(0))>0&&t.indexOf(keep,i)>=0&&t.indexOf(keep,i)<i+L)continue;if(DICT[c]||AUD.w[c]!==undefined){w=c;break;}}
    if(!w)w=t.charAt(i);toks.push(w);i+=w.length;}
  while(toks.length>6){var bi=-1,bl=1e9;for(var j=0;j<toks.length-1;j++){if(toks[j]===keep||toks[j+1]===keep)continue;var l=toks[j].length+toks[j+1].length;if(l<bl){bl=l;bi=j;}}if(bi<0)break;toks.splice(bi,2,toks[bi]+toks[bi+1]);}
  return toks;}
function bdRender(){var it=prRound.q[prRound.i];
  document.getElementById('bd-ans').innerHTML=it.pick.length?it.pick.map(function(ti,j){return '<button type="button" class="bd-t" onclick="bdBack('+j+')">'+esc(it.tiles[ti])+'</button>';}).join(''):'';
  document.getElementById('bd-bank').innerHTML=it.tiles.map(function(w,ti){var used=it.pick.indexOf(ti)>=0;return '<button type="button" class="bd-t'+(used?' used':'')+'"'+(used?' disabled':'')+' onclick="bdPick('+ti+')">'+esc(w)+'</button>';}).join('');
  document.getElementById('bd-chk').disabled=it.pick.length!==(it.need||it.tiles.length);}
function hasRec(w){return AUD.w[w]!==undefined||AUD.t[w]!==undefined||AUD.p[w]!==undefined;}
function bdPick(ti){var it=prRound.q[prRound.i];if(it.done)return;it.pick.push(ti);if(hasRec(it.tiles[ti]))speak(it.tiles[ti]);bdRender();}
function bdBack(j){var it=prRound.q[prRound.i];if(it.done)return;it.pick.splice(j,1);bdRender();}
function bdCheck(){var it=prRound.q[prRound.i];if(it.done)return;var ok=it.pick.map(function(ti){return it.tiles[ti];}).join('')===it.target;
  document.getElementById('bd-ans').classList.add(ok?'ok':'no');document.getElementById('bd-chk').disabled=true;document.querySelectorAll('#bd-bank .bd-t,#bd-ans .bd-t').forEach(function(b){b.disabled=true;});prResult(ok);}
// dictation (type the word)
function dcCheck(){var it=prRound.q[prRound.i];if(it.done)return;var inp=document.getElementById('dc-in'),v=prStrip(inp.value);if(!v){inp.focus();return;}
  var ok=v===prStrip(it.x.zh);inp.classList.add(ok?'ok':'no');inp.disabled=true;prResult(ok);}
function dcGiveUp(){var it=prRound.q[prRound.i];if(it.done)return;var inp=document.getElementById('dc-in');inp.disabled=true;prResult(false);}
function prEnd(){
  var R=prRound;prRound=null;var d=prToday();d.xp+=R.xp;prBumpStreak();
  var all=prItems().filter(function(x){return x.t!=='v';});
  if(prLearnedCount()>=all.length&&!S.cardsDone){S.cardsDone=true;}
  S.prRounds=(S.prRounds||0)+1;if(prDeck===(COURSE===1?'tyler':'core'+COURSE))S.cardRound=true;logEv('round',R.xp+'xp '+R.ok+'/'+R.tries);
  if(!S.xp)S.xp=0;S.xp+=R.xp;save();renderHub();
  document.getElementById('pr-play').hidden=true;var e=document.getElementById('pr-end');e.hidden=false;
  var acc=R.tries?Math.round(R.ok/R.tries*100):0;
  e.innerHTML='<div class="pr-done"><div class="pr-done-t">本组完成！ <span class="pr-sub">Round complete!</span></div>'+todayHtml()
    +'<div class="pr-stats"><div class="pr-tile"><b>+'+R.xp+'</b><span>⭐ 星星</span></div><div class="pr-tile"><b>'+acc+'%</b><span>🎯 正确率<i>Accuracy</i></span></div><div class="pr-tile"><b>'+prStreak()+'</b><span>🔥 连续天数<i>Day streak</i></span></div><div class="pr-tile"><b>'+prLearnedCount()+'/'+all.length+'</b><span>📚 已学<i>Learned</i></span></div></div>'
    +(function(){var its=prDeckItems(),nx=prNextDue(its),due=prDueList(its).length,nl=prNewLeft(its);return '<div class="pr-next">'+(due||nl?'今日计划还有 '+due+' 个复习、'+nl+' 个新词 <span>Still in today\u0027s plan: '+due+' reviews, '+nl+' new</span>':'今日计划完成！'+(nx?'下次复习 '+prWhen(nx).split(' ')[0]+' 后':'')+' <span>Today\u0027s plan is done.'+(nx?' Next review '+prWhen(nx).split(' ').slice(1).join(' '):'')+'</span>')+'</div>';})()+'<button type="button" class="pbtn" onclick="startRound()">再来一组 One more round →</button>'
    +'<button type="button" class="pbtn pbtn-dark" style="margin-top:8px" onclick="goGames()">下一步：词汇游戏 Next: word games →</button>'
    +'<button type="button" class="sbtn" style="width:100%;margin-top:8px" onclick="prHome()">返回 Back</button></div>';
  fxJudge(true);
}
function quitRound(){prSheetOff();if(prRound&&prRound.xp){var d=prToday();d.xp+=prRound.xp;save();}prRound=null;prHome();}
function browseCards(){var r=srs(),now=Date.now(),items=prDeckItems();
  wbOpen('<div class="wb-ph">单词列表 <span>Word list · '+items.length+'</span></div>'+items.map(function(x){var c=r[x.k],lv=c?c.b:0,tag=!lv?['未学','New','n']:lv>=PR_MASTER?['已掌握','Mastered','m']:['学习中','Learning','l'];
    return '<div class="lk-row"><button type="button" class="lk-say" onclick="prSay(prItems().filter(function(y){return y.k===\''+x.k+'\';})[0])">'+esc(x.zh)+'</button><div class="lk-b"><i>'+esc(x.py||'')+'</i><small>'+esc(x.en)+'</small>'+(lv?'<em class="lk-next">下次复习 '+prWhen(c.due).split(' ')[0]+(c.due<=now?'':' '+prWhen(c.due).split(' ')[1])+'</em>':'')+'</div><span class="wb-tag '+tag[2]+'">'+tag[0]+'</span></div>';}).join(''));}

// ── QUIZ ─────────────────────────────────────────────────────
function freshQuiz(){S.qIdx=0;S.qScore=0;S.qResults=[];S.qPick=[];S.qDraft=[];S.quizDone=false;save();renderQ();show('s-quiz');}
// Re-entering the quiz picks up where the learner left off.
function startQuiz(){
  var P=S.qPick||[],k=0;while(k<Qs.length&&P[k]!=null)k++;
  if(k===0){
    var draftAt=(S.qDraft||[]).findIndex(function(x){return x!=null;});
    if(draftAt>=0){S.qIdx=draftAt;renderQ();show('s-quiz');return;}
    freshQuiz();return;
  }
  S.qScore=(S.qResults||[]).filter(Boolean).length;
  if(k>=Qs.length){S.qIdx=Qs.length;show('s-quiz');showQuizSummary();return;}
  S.qIdx=k;renderQ();show('s-quiz');
}
function renderDots(){
  var d=document.getElementById('qdots');d.innerHTML='';
  for(var i=0;i<Qs.length;i++){
    var answered=!!(S.qPick&&S.qPick[i]!=null),e=document.createElement('button');
    e.type='button';e.className='qdot'+(answered?' dn':'')+(i===S.qIdx?' cu':'');
    e.setAttribute('aria-label','第 '+(i+1)+' 题'+(answered?'，已作答':'，未作答'));
    if(i===S.qIdx)e.setAttribute('aria-current','step');
    e.onclick=(function(j){return function(){quizJump(j);};})(i);d.appendChild(e);
  }
  quizUpdateNav();
}
function quizAllAnswered(){return Qs.every(function(_,i){return !!(S.qPick&&S.qPick[i]!=null);});}
function quizNextLabel(){if(S.qIdx<Qs.length-1)return '下一题 Next →';return quizAllAnswered()?'查看结果 See results →':'前往未答题 Go to unanswered →';}
function quizUpdateNav(){
  var prev=document.getElementById('q-prev'),next=document.getElementById('q-next'),pos=document.getElementById('q-position');
  if(prev)prev.disabled=S.qIdx<=0;
  if(next){
    var otherUnanswered=false;
    for(var i=0;i<Qs.length;i++)if(i!==S.qIdx&&(!S.qPick||S.qPick[i]==null)){otherUnanswered=true;break;}
    next.disabled=S.qIdx===Qs.length-1&&!quizAllAnswered()&&!otherUnanswered;
    next.textContent=S.qIdx<Qs.length-1?'下一题 ›':(quizAllAnswered()?'查看结果 ›':otherUnanswered?'找未答题 ›':'已到最后一题');
  }
  if(pos)pos.textContent='第 '+(S.qIdx+1)+' / '+Qs.length+' 题';
}
function quizStoreDraft(){if(!S.qDraft)S.qDraft=[];if(!S.qAns&&selIdx>=0){S.qDraft[S.qIdx]=selIdx;save();}}
function quizJump(i){
  if(i<0||i>=Qs.length)return;quizStoreDraft();S.qIdx=i;
  if(S.qPick&&S.qPick[i]!=null)reviewQ();else renderQ();
  hbRefresh();
}
function quizMove(dir){
  if(dir<0){if(S.qIdx>0)quizJump(S.qIdx-1);return;}
  if(S.qIdx<Qs.length-1){quizJump(S.qIdx+1);return;}
  for(var i=0;i<Qs.length;i++)if(i!==S.qIdx&&(!S.qPick||S.qPick[i]==null)){quizJump(i);return;}
  if(quizAllAnswered())showQuizSummary();
}
function quizOpenTranscript(){
  var sheet=document.getElementById('quiz-script-sheet'),list=document.getElementById('quiz-script-list');
  if(!sheet||!list)return;
  if(!sheet.dataset.ready){
    list.innerHTML=SCRIPT.map(function(L){return '<div class="quiz-script-line"><b>'+esc(L.sp)+' · '+esc(L.spe)+'</b><p>'+esc(L.zh)+'</p><small>'+esc(L.en)+'</small></div>';}).join('');
    sheet.dataset.ready='1';
  }
  sheet.hidden=false;document.getElementById('quiz-script-close').focus();
}
function quizCloseTranscript(){var sheet=document.getElementById('quiz-script-sheet');if(!sheet)return;sheet.hidden=true;var b=document.querySelector('.quiz-resource[onclick="quizOpenTranscript()"]');if(b)b.focus();}
function renderQ(){
  var ctl=document.getElementById('quiz-controls');if(ctl)ctl.hidden=false;
  renderDots();S.qAns=false;var q=Qs[S.qIdx];
  var existing=S.qPick&&S.qPick[S.qIdx]!=null,draft=!existing&&S.qDraft&&S.qDraft[S.qIdx]!=null?S.qDraft[S.qIdx]:null;
  var opts=q.opts.map(function(o,i){
    return '<button class="opt'+(draft===i?' sel':'')+'" aria-pressed="'+(draft===i?'true':'false')+'" onclick="selOpt('+i+')">'
      +'<div class="opt-cn">'+o.cn+'</div>'
      +'<div class="opt-en">'+o.en+'</div></button>';
  }).join('');
  var vl=document.getElementById('quiz-video-link');if(vl)vl.href=VIDEO_URL;
  document.getElementById('qbody').innerHTML=
    '<div class="qcard"><div class="qtag">'+q.tag+'</div>'
    +'<div class="qtext">'+q.cn+'</div>'
    +'<div class="qen">'+q.en+'</div>'
    +'<button type="button" class="fullen-btn" onclick="toggleFullEn()" aria-pressed="'+(fullEn?'true':'false')+'">'+(fullEn?'🌐 Hide English':'🌐 Show full English')+'</button></div>'

    +'<div class="opts">'+opts+'</div>'
    +'<div class="fb" id="fb"></div>'
    +'<button class="pbtn" id="nb" onclick="quizBtn()" '+(draft==null?'disabled':'')+'>'+(draft==null?'检查 Check':'检查 Check')+'</button>';
  document.getElementById('s-quiz').classList.toggle('full-en',fullEn);selIdx=draft==null?-1:draft;
}
var selIdx=-1,fullEn=false;try{fullEn=localStorage.getItem('navcsm-fullen')==='1';}catch(e){}
function toggleFullEn(){fullEn=!fullEn;try{localStorage.setItem('navcsm-fullen',fullEn?'1':'0');}catch(e){}
  document.getElementById('s-quiz').classList.toggle('full-en',fullEn);
  var b=document.querySelector('.fullen-btn');if(b){b.textContent=fullEn?'🌐 Hide English':'🌐 Show full English';b.setAttribute('aria-pressed',fullEn?'true':'false');}}
function selOpt(i){if(S.qAns)return;selIdx=i;if(!S.qDraft)S.qDraft=[];S.qDraft[S.qIdx]=i;document.querySelectorAll('.opt').forEach(function(b,j){b.classList.toggle('sel',j===i);b.setAttribute('aria-pressed',j===i?'true':'false');});document.getElementById('nb').disabled=false;save();}
function quizBtn(){if(!S.qAns){if(selIdx<0)return;pickOpt(document.querySelectorAll('.opt')[selIdx],selIdx);}else nextQ();}
function pickOpt(btn,i){
  if(S.qAns)return;S.qAns=true;var q=Qs[S.qIdx];var ok=!!q.opts[i].correct;if(ok)S.qScore++;
  if(!S.qResults)S.qResults=[];S.qResults[S.qIdx]=ok;if(!S.qPick)S.qPick=[];S.qPick[S.qIdx]=i;if(S.qDraft)S.qDraft[S.qIdx]=null;
  document.querySelectorAll('.opt').forEach(function(b,j){b.classList.add('dis');b.classList.remove('sel');if(q.opts[j].correct)b.classList.add('ok');else if(j===i&&!ok)b.classList.add('no');});
  var fb=document.getElementById('fb');fb.className='fb on '+(ok?'ok':'no');
  var fbCn=ok?(q.fb.en_ok||''):(q.fb.en_no||'');
  var fbEn=ok?q.fb.ok:q.fb.no;
  var enId='fb-en-'+S.qIdx;
  fb.innerHTML=(ok?'<strong class="quiz-cheer">🎉 答对啦！ You got it!</strong>':'')+fbCn;
  if(fbEn){var enDiv=document.createElement('div');enDiv.style.marginTop='6px';
    var tog=document.createElement('span');tog.className='en-inline';tog.textContent='English explanation ▸';
    tog.style.cssText='font-size:11px;opacity:.7;cursor:pointer;text-decoration:underline';
    var enTxt=document.createElement('div');enTxt.id=enId;enTxt.textContent=fbEn;
    enTxt.style.cssText='display:none;margin-top:4px;font-size:11px;opacity:.85;line-height:1.5';
    tog.addEventListener('click',function(){
      var open=enTxt.style.display!=='none';
      enTxt.style.display=open?'none':'block';
      tog.textContent=open?'English explanation ▸':'Hide English ▾';
    });
    enDiv.appendChild(tog);enDiv.appendChild(enTxt);fb.appendChild(enDiv);}
  var nbb=document.getElementById('nb');nbb.disabled=false;nbb.textContent=quizNextLabel();quizUpdateNav();
  fxJudge(ok);
  var optEls=document.querySelectorAll('.opt');
  if(ok){S.qStreak=(S.qStreak||0)+1;animEl(optEls[i],'pop-ok');burstAt(optEls[i],true);addFans(10);
    feedbackBar(true,['答对啦！🎉','太棒啦！✨','真棒！🎊'][Math.floor(Math.random()*3)],S.qStreak>=2?'连对 '+S.qStreak+' 题 · '+S.qStreak+' in a row':'Correct!',10,true);}
  else{S.qStreak=0;animEl(optEls[i],'shk-big');var ci=q.opts.findIndex(function(o){return o.correct;});setTimeout(function(){animEl(optEls[ci],'pop-ok');},350);
    feedbackBar(false,'差一点！ Not quite','正确答案是 '+'ABCD'[ci]+' · Correct answer: '+'ABCD'[ci]);}
  S.quizDone=quizAllAnswered();
  save();hbRefresh();
}
function toggleEl(id){var el=document.getElementById(id);if(el)el.style.display=el.style.display==='none'?'block':'none';}

function escAttr(t){return String(t).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function makeCnEnBlock(cn,en){return '<div data-en="'+escAttr(en)+'">'+cn+'</div>';}
function makeInsBlock(cn,en){return '<div data-ins="1" data-en="'+escAttr(en)+'">'+cn+'</div>';}
function setCnEn(el,cn,en){el.textContent=cn;el.setAttribute('data-en',en);addEnToggles(el.parentNode);}
// Adds a "查看英文" toggle to every element carrying data-en
var INS_SEL='.__never__';
function enBtnCheck(){var tb=document.getElementById('en-tbtn'),sc=document.querySelector('.screen.on');if(!tb||!sc)return;tb.style.display=sc.querySelector('.en-tog,.en-auto,.en-x,.dim-en')?'':'none';}
function addEnToggles(root){
  (root||document).querySelectorAll('[data-en]').forEach(function(el){
    for(var i=0;i<el.children.length;i++){if(el.children[i].classList.contains('en-tog')||el.children[i].classList.contains('en-ins'))return;}
    if(el.matches(INS_SEL)){var d=document.createElement('div');d.className='en-ins';d.textContent=el.getAttribute('data-en');el.appendChild(d);return;}
    var b=document.createElement('button');b.type='button';b.className='en-tog';b.textContent='English ▸';
    var t=document.createElement('div');t.className='en-txt';t.textContent=el.getAttribute('data-en');t.hidden=true;
    if(getComputedStyle(el).textAlign==='center'){b.style.marginLeft='auto';b.style.marginRight='auto';}
    b.setAttribute('aria-expanded','false');
    b.addEventListener('click',function(ev){ev.stopPropagation();t.hidden=!t.hidden;b.textContent=t.hidden?'English ▸':'Hide English ▾';b.setAttribute('aria-expanded',String(!t.hidden));});
    el.appendChild(b);el.appendChild(t);
  });
}

function nextQ(){quizMove(1);}
// Show an already-answered question again (going back), without changing the score.
function reviewQ(){
  renderQ();var q=Qs[S.qIdx],i=S.qPick[S.qIdx],ok=!!q.opts[i].correct;S.qAns=true;
  document.querySelectorAll('.opt').forEach(function(b,j){b.classList.add('dis');if(q.opts[j].correct)b.classList.add('ok');else if(j===i&&!ok)b.classList.add('no');});
  var fb=document.getElementById('fb');fb.className='fb on '+(ok?'ok':'no');
  fb.innerHTML=''+(ok?(q.fb.en_ok||''):(q.fb.en_no||''));
  var nb=document.getElementById('nb');nb.disabled=false;nb.textContent=quizNextLabel();quizUpdateNav();
  scheduleWrap();
}

// ── QUIZ SUMMARY ───────────────────────────────
function showQuizSummary(){
  var correct=S.qScore;var total=Qs.length;
  var rows=Qs.map(function(q,i){
    var ok=S.qResults&&S.qResults[i];
    return '<div style="display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px solid #F5E4D6">'
      +'<span style="font-size:16px;flex-shrink:0;margin-top:1px">'+(ok?'<span class="rep-ok">✓</span>':'<span class="rep-no">✗</span>')+'</span>'
      +'<div><div style="font-size:11px;color:#776151;margin-bottom:2px">'+q.tag+'</div>'
      +'<div style="font-size:13px;font-weight:500;color:#1F1A17;margin-bottom:2px" data-en="'+escAttr(q.en)+'">'+q.cn+'</div></div></div>';
  }).join('');
  var scoreMsg=correct===total?'满分！你完全读懂了这条视频。':correct>=3?'答对了'+correct+'题——理解得不错！':'答对了'+correct+'题，继续加油。';
  var scoreEn=correct===total?'Full marks! You fully understood this video.':correct>=3?'You got '+correct+' right — good understanding!':'You got '+correct+' right. Keep going!';
  document.getElementById('qbody').innerHTML=
    '<div style="text-align:center;padding:16px 0 12px">'
    +'<div class="mark">'+MARK_CHECK+'</div>'
    +'<div style="font-size:20px;font-weight:600;font-family:var(--serif);color:#1F1A17;margin-bottom:4px">'+correct+' / '+total+'</div>'
    +'<div style="font-size:13px;color:#776151;text-align:center">'+makeCnEnBlock(scoreMsg,scoreEn)+'</div></div>'
    +'<div style="margin-bottom:14px">'+rows+'</div>'
    +'<button class="pbtn" onclick="goStaging()">继续：视频结构任务 Continue: video structure →</button>'
    +'<button type="button" class="sbtn" style="width:100%;margin-top:8px" onclick="freshQuiz()">重新做一遍 Redo the questions</button>';
  document.getElementById('qdots').innerHTML='';
  var ctl=document.getElementById('quiz-controls');if(ctl)ctl.hidden=true;
}

// ── STAGING (connect-the-lines 连线题) ─────────────────────────
var stageColors=[
  {bg:'#F1ECE8',border:'#776151',text:'#5E4D41',stroke:'#776151',num:'①'},
  {bg:'#E5EEE2',border:'#436139',text:'#364D2E',stroke:'#436139',num:'②'},
  {bg:'#F8ECE1',border:'#8B5221',text:'#6E411A',stroke:'#8B5221',num:'③'},
  {bg:'#F7F0EA',border:'#B0512C',text:'#924324',stroke:'#B0512C',num:'④'},
  {bg:'#E8F0F1',border:'#395C61',text:'#304E53',stroke:'#395C61',num:'⑤'},
  {bg:'#F6EEE8',border:'#81535E',text:'#6B454E',stroke:'#81535E',num:'⑥'}
];
var matchState={};var selLabel=null;var lblOrder=[];var isDragging=false;var dragFromId=null;var dragFromDi=-1;var dragWasSel=false;var dragWasMatched=false;

function toggleStageEn(force){var sc=document.getElementById('s-staging');var on=force===undefined?!sc.classList.contains('seg-full'):force;sc.classList.toggle('seg-full',on);var b=document.getElementById('stage-en-btn');b.textContent=on?'🌐 Hide English':'🌐 Show full English';b.setAttribute('aria-pressed',on?'true':'false');if(typeof drawLines==='function')setTimeout(drawLines,30);}
var MODEQ=[
 {q:'「不看我这一头黄毛」，他一边说一边捋自己的头发',qe:'“If you don’t look at my blond hair”: as he says it, he strokes his hair',a:'img',why:'捋头发是动作，要看画面。',we:'Stroking his hair is an action; you need the picture.'},
 {q:'老婆给他染头发的时候，他大叫了一声',qe:'While his wife dyes his hair, he lets out a yell',a:'sp',why:'听他的叫声，就知道他觉得很凉。',we:'From his yell, you can tell he feels very cold.'},
 {q:'「眼皮咬合力堪比鳄鱼」',qe:'“Eyelid bite force rivals a crocodile’s”',a:'cap',why:'这个玩笑是屏幕上的花字，没人说出来。',we:'The joke is on-screen text (花字); nobody says it.'},
 {q:'画面突然变成黑白漫画风，定格，配音「救命，救命」（可以选不止一个）',qe:'The picture suddenly turns into a black-and-white comic and freezes, with a voice-over: “Help, help” (you can choose more than one)',a:'all',why:'三个都有：「救命」有人说，也是屏幕上的字，黑白漫画定格在画面里。',we:'All three: “Help” is spoken and also on screen, and the black-and-white comic freeze is in the picture.'},
 {q:'最后的「伪装失败」',qe:'“伪装失败” (Disguise failed) at the end',a:'cap',why:'结果只用一行花字，没人说话。',we:'The Result is just one line of on-screen text; nobody speaks.'}
];
var MODE_L={sp:'有人说 Spoken',cap:'屏幕上的字 On-screen text',img:'画面里的动作 In the picture'},MODE_SUB={sp:'说的话、声音 speech, sounds',cap:'字幕、花字 captions, on-screen text',img:'动作、特效 actions, effects'};
function modesDone(){return !!S.modePicks&&S.modeVer===5&&Object.keys(S.modePicks).length>=MODEQ.length;}
function modesLeft(){return MODEQ.length-(S.modePicks?Object.keys(S.modePicks).length:0);}
function modesBtn(){var b=document.getElementById('modes-next'),e=document.getElementById('modes-left');if(!b)return;var n=modesLeft();b.classList.toggle('btn-wait',n>0);
  e.style.display=n>0?'block':'none';e.innerHTML=n>0?'还有 '+n+' 题没选<span class="en-x"> · '+n+' left</span>':'';}
function modesNext(){var n=modesLeft();if(n>0){var c=null;for(var i=0;i<MODEQ.length;i++)if(!(S.modePicks&&S.modePicks[i]!=null)){c=document.getElementById('mq-'+i);break;}
  if(c&&c.scrollIntoView)c.scrollIntoView({block:'center',behavior:'smooth'});guideSay('think','还有 '+n+' 题没选，先做完再继续。','There are still '+n+' to choose. Finish them first.',5000);return;}goChoices();}
function goModes(){if(S.modeVer!==5){S.modePicks={};S.modeVer=5;save();}renderModeQ();modesBtn();show('s-modes');}
function renderModeQ(){var el=document.getElementById('mode-q');if(!el)return;
  el.innerHTML=MODEQ.map(function(m,i){return '<div class="mode-card" id="mq-'+i+'"><div class="mode-q" data-en="'+escAttr(m.qe)+'">'+esc(m.q)+'</div><div class="mode-btns">'
    +['sp','cap','img'].map(function(k){return '<button type="button" class="mode-btn" onclick="'+(m.a==='all'?'modeToggle('+i+',this)':'pickMode('+i+',\''+k+'\')')+'">'+MODE_L[k].split(' ')[0]+'<span class="en-x"> '+MODE_L[k].split(' ').slice(1).join(' ')+'</span><span class="mode-sub">'+MODE_SUB[k].split(' ')[0]+'<span class="en-x"> '+MODE_SUB[k].split(' ').slice(1).join(' ')+'</span></span></button>';}).join('')+'</div>'+(m.a==='all'?'<button type="button" class="mode-chk" disabled onclick="modeCheck('+i+')">选好了 <span class="en-x">Check</span></button>':'')+'<div class="mode-why" hidden></div></div>';}).join('');
  if(S.modePicks)Object.keys(S.modePicks).forEach(function(i){pickMode(+i,S.modePicks[i],true);});}
function pickMode(i,k,quiet){var m=MODEQ[i],card=document.getElementById('mq-'+i);if(card.classList.contains('done'))return;if(!S.modePicks)S.modePicks={};S.modePicks[i]=k;save();
  card.classList.add('done');var all=m.a==='all',picked=String(k).split(','),ok=all?picked.length===3:k===m.a;
  card.querySelectorAll('.mode-btn').forEach(function(b,j){var kk=['sp','cap','img'][j];b.disabled=true;b.classList.remove('sel');if(all||kk===m.a)b.classList.add('ok');else if(kk===k)b.classList.add('no');});
  var chk=card.querySelector('.mode-chk');if(chk)chk.remove();
  var w=card.querySelector('.mode-why');w.hidden=false;w.innerHTML=makeCnEnBlock((ok?'对了！':(all?'还差一点。':'答案是「'+MODE_L[m.a].split(' ')[0]+'」。'))+m.why,(ok?'Right! ':(all?'Almost. ':'Answer: '+MODE_L[m.a].split(' ').slice(1).join(' ')+'. '))+m.we);
  modesBtn();
  if(!quiet){fxJudge(ok);if(typeof renderHub==='function')try{renderHub();}catch(e){}
    if(!modesLeft())setTimeout(function(){var b=document.getElementById('modes-next');if(b&&b.scrollIntoView)b.scrollIntoView({block:'center',behavior:'smooth'});},1200);}}
function modeToggle(i,b){b.classList.toggle('sel');var c=document.getElementById('mq-'+i);c.querySelector('.mode-chk').disabled=!c.querySelector('.mode-btn.sel');}
function modeCheck(i){var c=document.getElementById('mq-'+i),ks=[];c.querySelectorAll('.mode-btn').forEach(function(b,j){if(b.classList.contains('sel'))ks.push(['sp','cap','img'][j]);});if(ks.length)pickMode(i,ks.join(','));}
function goStaging(){
  if(S.stageVer!==6){S.stageMatch=null;if(S.stageCorrect!=null&&S.stageCorrect>6)S.stageCorrect=6;S.stageVer=6;save();}
  matchState={};selLabel=null;
  lblOrder=stageData.map(function(_,i){return i;});   // stages stay in order ①–⑤; only the clips are shuffled
  var labelsEl=document.getElementById('match-labels');labelsEl.innerHTML='';
  var segsEl=document.getElementById('match-segs');segsEl.innerHTML='';
  lblOrder.forEach(function(di){
    var s=stageData[di];var col=stageColors[di];
    var el=document.createElement('div');
    el.className='match-lbl';el.id='lbl-'+s.id;
    el.style.background=col.bg;el.style.border='2px solid '+col.border;el.style.color=col.text;
    el.innerHTML='<span class="match-lbl-num">'+col.num+'</span>'
      +'<div class="match-lbl-name">'+s.label+(s.tag?' <span class="match-tag">'+s.tag+'</span>':'')+'</div>'
      +'<div class="match-lbl-sub">'+s.label_en+'</div>';
    // taps and drags on labels are both handled in setupDragListeners (pointer events)
    labelsEl.appendChild(el);
  });
  var segOrder=stageData.map(function(_,i){return i;});
  for(var si=segOrder.length-1;si>0;si--){
    var sj=Math.floor(Math.random()*(si+1));var st=segOrder[si];segOrder[si]=segOrder[sj];segOrder[sj]=st;
  }
  segOrder.forEach(function(di){
    var s=stageData[di];
    var el=document.createElement('div');
    el.className='match-seg';el.id='seg-'+di;
    el.dataset.di=di;
    el.innerHTML='<div class="seg-cn">'+s.desc+'</div><div class="seg-en">'+s.desc_en+'</div>';
    el.addEventListener('click',function(){onSegClick(di);});
    segsEl.appendChild(el);
  });
  document.getElementById('stage-check-btn').disabled=true;
  document.getElementById('stage-result').style.display='none';
  document.getElementById('stage-check-btn').style.display='block';
  document.getElementById('stage-err').style.display='none';
  // restore saved matches (and results, if already checked)
  if(S.stageMatch){Object.keys(S.stageMatch).forEach(function(id){if(stageData.some(function(s){return s.id===id;})){matchState[id]=S.stageMatch[id];updateLabelDone(id);}});
    document.getElementById('stage-check-btn').disabled=Object.keys(matchState).length<stageData.length;}
  drawLines();
  show('s-staging');
  setupDragListeners();
  if(S.stageCorrect!=null&&Object.keys(matchState).length===stageData.length)checkStaging(true);
}

function onLabelClick(id,di){
  if(matchState[id]!==undefined){disconnectLabel(id);return;}
  if(selLabel===id){
    selLabel=null;
    var e=document.getElementById('lbl-'+id);if(e)e.classList.remove('sel');
    return;
  }
  if(selLabel){var old=document.getElementById('lbl-'+selLabel);if(old)old.classList.remove('sel');}
  selLabel=id;
  var e=document.getElementById('lbl-'+id);if(e)e.classList.add('sel');
}

function onSegClick(segIdx){
  if(!selLabel){
    var had=null;Object.keys(matchState).forEach(function(k){if(matchState[k]===segIdx)had=k;});
    if(had){disconnectLabel(had);return;}
    var err=document.getElementById('stage-err');
    err.textContent='请先选择一个阶段，再选择视频片段。 Choose a stage first, then a video clip.';
    err.style.display='block';
    setTimeout(function(){err.style.display='none';},2000);
    return;
  }
  var existing=null;
  Object.keys(matchState).forEach(function(k){if(matchState[k]===segIdx)existing=k;});
  if(existing===selLabel){disconnectLabel(selLabel);return;}
  if(existing){delete matchState[existing];updateLabelDone(existing);}
  matchState[selLabel]=segIdx;
  var lblEl=document.getElementById('lbl-'+selLabel);
  if(lblEl){lblEl.classList.remove('sel');lblEl.classList.add('done');}
  var justLinked=selLabel;selLabel=null;S.stageMatch=Object.assign({},matchState);save();
  document.getElementById('stage-err').style.display='none';
  drawLines();
  setTimeout(function(){walkerOnce(justLinked);},0);
  document.getElementById('stage-check-btn').disabled=Object.keys(matchState).length<stageData.length;
}

function disconnectLabel(id){
  delete matchState[id];S.stageMatch=Object.assign({},matchState);save();
  var lblEl=document.getElementById('lbl-'+id);
  if(lblEl){lblEl.classList.remove('sel','done');if(selLabel===id)selLabel=null;}
  drawLines();
  document.getElementById('stage-check-btn').disabled=true;
}

function updateLabelDone(id){
  var el=document.getElementById('lbl-'+id);if(!el)return;
  if(matchState[id]!==undefined)el.classList.add('done');
  else el.classList.remove('done');
}

function getNodeRight(el,container){
  var er=el.getBoundingClientRect();var cr=container.getBoundingClientRect();
  return{x:er.right-cr.left,y:er.top-cr.top+er.height/2};
}
function getNodeLeft(el,container){
  var er=el.getBoundingClientRect();var cr=container.getBoundingClientRect();
  return{x:er.left-cr.left,y:er.top-cr.top+er.height/2};
}

var SHOW_LINES=false;
function drawLines(previewPt){
  var svg=document.getElementById('match-svg');
  var root=document.getElementById('match-root');
  svg.innerHTML='';
  // Stage tag on each matched clip — this is what shows the match on phones, where lines are hidden
  document.querySelectorAll('.match-seg .seg-tag').forEach(function(t){t.parentNode.removeChild(t);});
  Object.keys(matchState).forEach(function(lblId){
    var segEl=document.getElementById('seg-'+matchState[lblId]);
    var di=stageData.findIndex(function(s){return s.id===lblId;});
    if(!segEl||di<0)return;
    var col=stageColors[di];var tag=document.createElement('span');
    tag.className='seg-tag';tag.style.background=col.border;tag.style.color='#FDFCFB';
    tag.textContent=col.num+' '+stageData[di].label;segEl.appendChild(tag);
  });
  if(SHOW_LINES)Object.keys(matchState).forEach(function(lblId){
    var segIdx=matchState[lblId];
    var lblEl=document.getElementById('lbl-'+lblId);
    var segEl=document.getElementById('seg-'+segIdx);
    if(!lblEl||!segEl)return;
    var di=stageData.findIndex(function(s){return s.id===lblId;});
    var col=stageColors[di];
    var A=getNodeRight(lblEl,root);var B=getNodeLeft(segEl,root);
    var cx1=A.x+(B.x-A.x)*0.45;var cy1=A.y;
    var cx2=A.x+(B.x-A.x)*0.55;var cy2=B.y;
    var isCorrect=lblEl.classList.contains('correct-lbl');
    var isWrong=lblEl.classList.contains('wrong-lbl');
    var path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d','M'+A.x+','+A.y+' C'+cx1+','+cy1+' '+cx2+','+cy2+' '+B.x+','+B.y);path.setAttribute('data-lbl',lblId);
    path.setAttribute('stroke',isCorrect?'#436139':isWrong?'#B0512C':col.stroke);
    path.setAttribute('stroke-width',isCorrect||isWrong?'3':'2.5');
    path.setAttribute('fill','none');
    path.setAttribute('stroke-opacity',isCorrect||isWrong?'1':'.7');
    path.setAttribute('stroke-dasharray',isCorrect||isWrong?'':'6,3');
    path.style.pointerEvents='stroke';path.style.cursor=isCorrect||isWrong?'default':'pointer';
    if(!isCorrect&&!isWrong){path.addEventListener('click',function(){disconnectLabel(lblId);});}
    svg.appendChild(path);
    if(!isCorrect&&!isWrong){
      var mx=(A.x+B.x)/2;var my=(A.y+B.y)/2;
      var circle=document.createElementNS('http://www.w3.org/2000/svg','circle');
      circle.setAttribute('cx',mx);circle.setAttribute('cy',my);circle.setAttribute('r','8');
      circle.setAttribute('fill','#FDFCFB');circle.setAttribute('stroke',col.stroke);circle.setAttribute('stroke-width','1.5');
      circle.style.pointerEvents='all';circle.style.cursor='pointer';
      var xt=document.createElementNS('http://www.w3.org/2000/svg','text');
      xt.setAttribute('x',mx);xt.setAttribute('y',my+4);xt.setAttribute('text-anchor','middle');
      xt.setAttribute('font-size','10');xt.setAttribute('fill',col.stroke);xt.setAttribute('pointer-events','none');
      xt.textContent='×';
      circle.addEventListener('click',function(){disconnectLabel(lblId);});
      svg.appendChild(circle);svg.appendChild(xt);
    }
  });
  // draw drag preview rubber-band line
  if(previewPt&&dragFromId){
    var fromEl=document.getElementById('lbl-'+dragFromId);
    if(fromEl){
      var A2=getNodeRight(fromEl,root);
      var B2=previewPt;
      var cx1b=A2.x+(B2.x-A2.x)*0.45;var cy1b=A2.y;
      var cx2b=A2.x+(B2.x-A2.x)*0.55;var cy2b=B2.y;
      var col2=stageColors[dragFromDi>=0?dragFromDi:0];
      var prev=document.createElementNS('http://www.w3.org/2000/svg','path');
      prev.setAttribute('d','M'+A2.x+','+A2.y+' C'+cx1b+','+cy1b+' '+cx2b+','+cy2b+' '+B2.x+','+B2.y);
      prev.setAttribute('stroke',col2.stroke);
      prev.setAttribute('stroke-width','2');
      prev.setAttribute('fill','none');
      prev.setAttribute('stroke-opacity','.5');
      prev.setAttribute('stroke-dasharray','5,4');
      prev.style.pointerEvents='none';
      prev.id='preview-path';svg.appendChild(prev);if(!walkRaf)walkerLoop();
    }
  }
}

function setupDragListeners(){
  var root=document.getElementById('match-root');
  var svg=document.getElementById('match-svg');
  // pointer move on root – draw preview
  root.onpointermove=function(e){
    if(!isDragging)return;
    var cr=root.getBoundingClientRect();
    var pt={x:e.clientX-cr.left,y:e.clientY-cr.top};
    drawLines(pt);
  };
  // pointer up on root – cancel drag if not over a seg
  root.onpointerup=function(e){
    if(!isDragging)return;
    isDragging=false;walkerHide();
    root.releasePointerCapture&&root.releasePointerCapture(e.pointerId);
    // check if released over a seg
    var target=document.elementFromPoint(e.clientX,e.clientY);
    var segEl=target&&(target.closest?target.closest('.match-seg'):null);
    var lblHit=target&&(target.closest?target.closest('.match-lbl'):null);
    if(segEl&&segEl.dataset&&segEl.dataset.di!==undefined){
      var di=parseInt(segEl.dataset.di,10);
      onSegClick(di);
    } else if(lblHit&&dragFromId&&lblHit.id==='lbl-'+dragFromId){
      // a tap on a label (no drag): matched → undo; already selected → deselect; else keep selected
      if(dragWasMatched){disconnectLabel(dragFromId);}
      else if(dragWasSel){lblHit.classList.remove('sel');selLabel=null;}
    } else {
      // cancel – deselect
      if(dragFromId){
        var lblEl=document.getElementById('lbl-'+dragFromId);
        if(lblEl&&selLabel===dragFromId){lblEl.classList.remove('sel');}
      }
      selLabel=null;
    }
    dragFromId=null;dragFromDi=-1;
    drawLines();
  };
  // attach pointerdown to each label for drag start
  document.querySelectorAll('.match-lbl').forEach(function(lblEl){
    lblEl.onpointerdown=function(e){
      var id=lblEl.id.replace('lbl-','');
      var di=stageData.findIndex(function(s){return s.id===id;});
      if(lblEl.classList.contains('correct-lbl')||lblEl.classList.contains('wrong-lbl'))return;
      e.preventDefault();
      dragWasSel=(selLabel===id);
      dragWasMatched=(matchState[id]!==undefined);
      isDragging=true;
      dragFromId=id;
      dragFromDi=di;
      selLabel=id;
      // clear old sel
      document.querySelectorAll('.match-lbl.sel').forEach(function(x){x.classList.remove('sel');});
      lblEl.classList.add('sel');
      root.setPointerCapture&&root.setPointerCapture(e.pointerId);
    };
  });
}

function checkStaging(quiet){
  var correct=0;
  stageData.forEach(function(s,i){
    var lblEl=document.getElementById('lbl-'+s.id);
    var segEl=document.getElementById('seg-'+i);
    if(lblEl){lblEl.classList.remove('sel','done');}
    if(segEl){segEl.classList.remove('seg-active');}
    if(matchState[s.id]===i){
      correct++;
      if(lblEl)lblEl.classList.add('correct-lbl');
      if(segEl){segEl.classList.add('correct-seg','seg-locked');}
    } else {
      if(lblEl)lblEl.classList.add('wrong-lbl');
      var wrongSegEl=segEl;
      if(wrongSegEl){
        wrongSegEl.classList.add('wrong-seg','seg-locked');
        wrongSegEl.classList.add('shk');
        setTimeout(function(){wrongSegEl.classList.remove('shk');},400);
      }
    }
  });
  drawLines();
  document.getElementById('stage-insight').innerHTML=COURSE!==1?makeCnEnBlock(CUR.insight[0],CUR.insight[1]):makeCnEnBlock(
    '铁蛋这条视频有六个阶段：打招呼、动机、挑战设定、准备、挑战过程、结果。<strong>挑战过程和结果是成对出现的</strong>：见孩子 → 孩子的反应；见丈母娘 → 丈母娘和儿子的反应。一共两轮。'
    +'<br>结果不只靠说：丈母娘的笑声已经告诉观众伪装失败了，最后一行花字「伪装失败」再确认一次。'
    ,'Tyler\u0027s video has six stages: Greeting, Motivation, Challenge set-up, Preparation, Challenge process, Result. The Challenge process and Result come in pairs: meeting his children → their reaction; meeting his mother-in-law → her and his son\u0027s reactions. Two rounds in all. The result is not only said: her laughter already shows the disguise failed, and the caption “伪装失败” confirms it.');
  document.getElementById('stage-result').style.display='block';
  document.getElementById('stage-check-btn').style.display='none';

  S.stageCorrect=correct;save();if(quiet)return;fxJudge(correct===stageData.length);
  document.querySelectorAll('.match-seg.correct-seg').forEach(function(el,k){setTimeout(function(){animEl(el,'pop-ok');burstAt(el,true);},k*180);});
  addFans(correct*10);
  if(correct===stageData.length)feedbackBar(true,'全部配对正确！','All matched!',correct*10);
  else feedbackBar(false,'对了 '+correct+' 个 · '+correct+'/'+stageData.length+' correct','看看下面的解释 · Read the explanation below',correct?correct*10:0);
}
function showStagingSummary(){show('s-staging-summary');}
function finishL1(){
  if(false){
    var miss=l1Missing();
    showLevelMenu(1);
    guideSay('think','还差「'+miss.join('」「')+'」没做完。完成 Lesson 2 的全部任务，才能解锁 Lesson 3。','You still need to finish: '+miss.join(', ')+'. Complete every Lesson 2 task to unlock Lesson 3.',9000);
    return;
  }
  unlock(2);S.l1Done=true;save();
  document.getElementById('re').innerHTML=MARK_CHECK;
  document.getElementById('rt2').textContent='Lesson 2 完成！';
  setCnEn(document.getElementById('rs2'),'答对了 '+S.qScore+' / 5 题！接着去 Lesson 3 看评论吧。','You got '+S.qScore+' / 5 right! Next, try Lesson 3.');
  document.getElementById('sco').textContent=S.qScore+' / 5';
  document.getElementById('scol').textContent='理解得分 Comprehension score';
  document.getElementById('fan-total').textContent=S.fans;
  document.getElementById('r-insight').innerHTML=makeCnEnBlock(
    '你看懂了铁蛋的视频。接下来，看看网友在评论区怎么回应。',
    'You understood Tiedan\'s video. Next, see how viewers respond in the comments.');
  var rn=document.getElementById('r-next');rn.hidden=false;document.getElementById('r-back').className='sbtn';
  if(COURSE!==1){setCnEn(document.getElementById('rs2'),'答对了 '+S.qScore+' / 5 题！这条视频学完了。','You got '+S.qScore+' / 5 right! You have finished this video.');
    document.getElementById('r-insight').innerHTML=makeCnEnBlock('你看懂了这条视频的结构。回到精讲视频目录，学下一条吧。','You understood the structure of this video. Go back to the video list and try the next one.');
    rn.setAttribute('onclick','goChallengeVideos()');rn.innerHTML='回到精讲视频目录 <span>Back to the video list</span> →';}
  else{rn.setAttribute('onclick',"tJump('dm0')");rn.innerHTML='下一步：Lesson 3 看评论 <span>Next: Lesson 3, read comments</span> →';}
  if(COURSE!==1&&unitReady()){document.getElementById('r-insight').innerHTML=makeCnEnBlock('三个精讲视频都学完了！单元任务已经打开：比较三个视频，再发你自己的挑战视频。','You have finished all three videos! The unit project is open: compare the three videos, then post your own challenge video.');
    rn.setAttribute('onclick',"tJump('cmp')");rn.innerHTML='开始单元任务 <span>Start the unit project</span> →';}
  renderHub();show('s-result');
}

// ── DANMU (3 rounds) ─────────────────────────────────────────
var dmTimers=[];
function resetDmWrong(r){if(!S.dmWrongItems)S.dmWrongItems=[[],[],[]];if(r<3){S.dmWrongItems[r]=[];S.dmWrong[r]=0;}}
function initDanmu(){
  S.dmRound=0;resetDmWrong(0);
  document.getElementById('dm-btn').style.display='block';
  document.getElementById('dm-between').style.display='none';
  document.getElementById('dm-done').style.display='none';
  document.getElementById('dm-caught').textContent='0';
  document.getElementById('dm-round').textContent='1';
  document.getElementById('dm-fill').style.width='0%';
  document.getElementById('danmu-screen').innerHTML='';
  var r0=dmRounds[0];document.getElementById('dm-task-banner').innerHTML=makeInsBlock(r0.task,r0.task_en);
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
}
function startDanmuRound(){
  document.getElementById('dm-btn').style.display='none';
  document.getElementById('dm-between').style.display='none';
  document.getElementById('dm-caught').textContent='0';
  document.getElementById('dm-fill').style.width='0%';
  var scr=document.getElementById('danmu-screen');scr.innerHTML='';
  var round=dmRounds[S.dmRound];
  var total=Math.min(DM_PICKS,round.items.filter(function(i){return i.type===round.target;}).length);   // learners pick 3 per round
  document.getElementById('dm-need').textContent=total;
  guideHide();
  if(!S.dmWrongItems)S.dmWrongItems=[[],[],[]];
  if(!S.dmWrongItems[S.dmRound])S.dmWrongItems[S.dmRound]=[];
  launchWave(round,0,total,scr);
}
var DM_PICKS=3;
function dmPicks(a,b){return Object.keys(a||{}).length+Object.keys(b||{}).length;}
function launchWave(round,caught,total,scr,taggedOk,taggedWrong){
  if(!taggedOk)taggedOk={};
  if(!taggedWrong)taggedWrong={};
  var W=scr.offsetWidth||400;
  var ROW_H=W<480?44:52;
  var ROWS=Math.max(3,Math.floor(((scr.offsetHeight||312)-40)/ROW_H)+1);
  var DUR=dmDur();             // time for one danmu to cross the screen — set by the speed slider
  var SPACING=Math.round(DUR*0.115); // gap between danmu scales with the speed
  scr.innerHTML='';
  var combo=0;
  // shuffle the order every pass so distractors are mixed in with the answers
  var order=round.items.slice();
  for(var si=order.length-1;si>0;si--){var sj=Math.floor(Math.random()*(si+1));var sx=order[si];order[si]=order[sj];order[sj]=sx;}
  order.forEach(function(item,idx){
    var t=setTimeout(function(){
      var el=document.createElement('div');el.className='danmu-item';
      el.innerHTML=item.txt+(item.en?'<span class="dm-en-gloss"> — '+item.en+'</span>':'');
      el.style.background=item.col;el.style.color=item.tc;
      el.style.top=((idx%ROWS)*ROW_H+8)+'px';
      var dur=dmDur();el.style.left=(W+10)+'px';el.style.transition='left '+dur+'ms linear';
      // Restore tagged state from previous wave
      if(taggedOk[item.txt]){el.classList.add('tagged-ok');}
      else if(taggedWrong[item.txt]){el.classList.add('tagged-wrong');}
      el.addEventListener('click',function(){
        if(el.classList.contains('tagged-ok')||el.classList.contains('tagged-wrong'))return;
        if(dmPicks(taggedOk,taggedWrong)>=total)return;
        if(item.type===round.target){
          el.classList.add('tagged-ok');taggedOk[item.txt]=true;caught++;combo++;fxJudge(true);addFans(5);if(combo>=3&&combo%3===0)animEl(document.querySelector('.danmu-wrap'),'dm-glow');
          dmPop(scr,el,true,'✓ '+DM_CAT_CN[round.target]+(combo>=2?'  连对 ×'+combo:''),'About '+DM_CAT_EN[round.target]+(combo>=2?' · combo ×'+combo:''));
          document.getElementById('guide').setAttribute('data-mood','happy');
        } else {
          el.classList.add('tagged-wrong');taggedWrong[item.txt]=true;combo=0;fxJudge(false);
          dmPop(scr,el,false,'✗ 这是'+(DM_CAT_CN[DM_CAT[item.txt]]||'别的话题'),'This one is about '+(DM_CAT_EN[DM_CAT[item.txt]]||'something else'));
          if(S.dmWrongItems[S.dmRound].indexOf(item.txt)<0)S.dmWrongItems[S.dmRound].push(item.txt);
          S.dmWrong[S.dmRound]=S.dmWrongItems[S.dmRound].length;save();
          document.getElementById('guide').setAttribute('data-mood','oops');
        }
        // the round ends once the learner has picked as many danmu as the round asks for, right or wrong
        var picks=dmPicks(taggedOk,taggedWrong);
        document.getElementById('dm-caught').textContent=picks;
        document.getElementById('dm-fill').style.width=Math.round(picks/total*100)+'%';
        if(picks>=total){
          dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
          S.dmScores[S.dmRound]=caught;
          setTimeout(function(){endDanmuRound(round,caught);},500);
        }
      });
      scr.appendChild(el);
      requestAnimationFrame(function(){requestAnimationFrame(function(){el.style.left='-300px';});});
      el.addEventListener('transitionend',function(){if(el.parentNode)el.parentNode.removeChild(el);});
      setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el);},dur*4);
    },idx*SPACING);dmTimers.push(t);
  });
  var relaunchDelay=round.items.length*SPACING+DUR+600;
  var rt=setTimeout(function(){
    if(dmPicks(taggedOk,taggedWrong)<total){launchWave(round,caught,total,scr,taggedOk,taggedWrong);}
  },relaunchDelay);
  dmTimers.push(rt);
}
// Explains each wrong tap: what the comment is really about
function wrongPicksHtml(r,target){
  var list=(S.dmWrongItems&&S.dmWrongItems[r])||[];
  var tcn=DM_TARGET_CN[target],ten=DM_TARGET_EN[target];
  var h='<div class="wp-box"><div class="wp-title">你点错的弹幕 · Your wrong picks</div>';
  if(!list.length){
    return h+'<div class="wp-none">'+makeCnEnBlock('这一轮没有点错，很棒！','No wrong picks this round — well done!')+'</div></div>';
  }
  list.forEach(function(txt){
    var a=DM_ABOUT[txt]||{cn:'和本轮任务无关',en:'not related to this round\u0027s task'};
    h+='<div class="wp-item"><div class="wp-quote">「'+esc(txt)+'」</div>'
      +makeCnEnBlock('这条不是在说'+tcn+'。它'+esc(a.cn)+'。',
        'This one is not about '+ten+'. It '+a.en+'.')+'</div>';
  });
  return h+'</div>';
}
function endDanmuRound(round,caught){
  var total=Math.min(DM_PICKS,round.items.filter(function(i){return i.type===round.target;}).length);   // learners pick 3 per round
  var insHtml='<strong>选对了 '+caught+' / '+total+' 条 · '+caught+' of your '+total+' picks were right</strong><br>'
    +makeCnEnBlock(round.insight,round.insight_en)+wrongPicksHtml(S.dmRound,round.target);
  document.getElementById('dm-round-insight').innerHTML=insHtml;
  S.dmDone[S.dmRound]=true;save();
  var nWrong=(S.dmWrongItems&&S.dmWrongItems[S.dmRound]||[]).length;
  document.getElementById('dm-between').style.display='block';
  var isLast=S.dmRound>=dmRounds.length-1;
  document.getElementById('dm-next-btn').textContent=isLast?'查看总结 See the summary →':'下一轮 Next round →';
  guideSay('happy','这一轮选好了！往下看看结果。','This round is done! Look below for your result.',6000);
  setTimeout(function(){var b=document.getElementById('dm-between');if(b&&b.scrollIntoView)b.scrollIntoView({block:'start',behavior:'smooth'});},300);
}
function nextDanmuRound(){
  S.dmRound++;setTimeout(hbRefresh,0);
  resetDmWrong(S.dmRound);
  if(S.dmRound>=dmRounds.length){
    showDanmuDone();return;
  }
  document.getElementById('dm-between').style.display='none';
  document.getElementById('dm-round').textContent=S.dmRound+1;
  var r=dmRounds[S.dmRound];
  document.getElementById('dm-task-banner').innerHTML=makeInsBlock(r.task,r.task_en);
  document.getElementById('danmu-screen').innerHTML='';
  document.getElementById('dm-btn').style.display='block';
}
function showDanmuDone(){
  document.getElementById('dm-between').style.display='none';
  var scoreHtml='';
  var labels=['语言能力 Language','外貌造型 Looks','家庭氛围 Family'];
  S.dmScores.forEach(function(sc,i){
    scoreHtml+='<div class="dm-score-box"><div class="dm-score-val">'+sc+'</div><div class="dm-score-lbl">'+labels[i]+'</div></div>';
  });
  document.getElementById('dm-score-row').innerHTML=scoreHtml;
  document.getElementById('dm-final-insight').innerHTML=makeCnEnBlock(
    '写评论可以很直接：说他的中文、他的样子、他的家人都行。',
    'Comments can be direct: about his Chinese, his looks or his family.');
  document.getElementById('dm-done').style.display='block';

}

// ── WRITE COMMENT ─────────────────────────────────────────────
function renderFormStep(){
  var l=document.getElementById('form-link');if(l)l.href=SURVEY_URL||'#';
  var f=document.getElementById('form-feed');
  if(f)f.innerHTML=REPLY_TARGETS.map(function(id){var c=rcById(id);
    return '<div class="f-item">'+avatar(c.who)+'<div class="f-body"><div class="f-who">'+esc(c.who)+'</div><div class="f-text" data-en="'+escAttr(c.en)+'">'+esc(c.cn)+'</div><div class="f-meta">'+(c.replies?'<span>'+c.replies+' 条回复</span>':'')+'</div></div><div class="f-like">'+HEART+'<span>'+fmtN(c.likes)+'</span></div></div>';}).join('');
  var ck=document.getElementById('form-done-chk');if(ck)ck.checked=!!S.formDone;
  var nb=document.getElementById('form-next');if(nb)nb.style.display=S.formDone?'':'none';
}
function formDone(v){S.formDone=!!v;save();var nb=document.getElementById('form-next');if(nb)nb.style.display=v?'':'none';
  if(v){fxJudge(true);if(!S.commentFansGiven){S.commentFansGiven=true;addFans(30);}guideSay('happy','提交好了！老师会看你的评论和回复。','Submitted! The teacher will read your comment and reply.',6000);}renderHub();}
function goWriteComment(){
  S.checkedItems={};
  renderFormStep();
  document.getElementById('check-comment-btn').textContent='检查我的评论 Check →';
  document.getElementById('comment-input').value=S.comment||'';
  document.getElementById('emoji-bar-comment').innerHTML=emojiBarHtml('comment-input');renderCommentImg();
  document.getElementById('comment-result').style.display='none';
  document.getElementById('comment-err').classList.remove('on');
  var checks=commentCriteria.map(function(c){
    return '<div class="check-row" data-en="'+escAttr(c.en)+'">'
      +'<button type="button" class="check-item" id="chk-'+c.id+'" aria-pressed="false" onclick="toggleCheck(\''+c.id+'\')">'
      +'<span class="check-box" id="chkbox-'+c.id+'"></span>'
      +'<span class="check-txt">'+c.text+'</span></button></div>';
  }).join('');
  document.getElementById('comment-checklist').innerHTML=checks;
  show('s-write');
}
function toggleCheck(id){
  S.checkedItems[id]=!S.checkedItems[id];
  var item=document.getElementById('chk-'+id);
  var box=document.getElementById('chkbox-'+id);
  if(S.checkedItems[id]){item.classList.add('checked');box.innerHTML='✓';}
  else{item.classList.remove('checked');box.innerHTML='';}
  item.setAttribute('aria-pressed',S.checkedItems[id]?'true':'false');
  save();
}
function checkComment(){
  var val=document.getElementById('comment-input').value.trim();
  if(!val&&!S.commentImg){document.getElementById('comment-err').classList.add('on');return;}
  document.getElementById('comment-err').classList.remove('on');
  S.comment=val;S.commentChecked=true;
  if(!val){S.langResult=[{lv:'good',cn:'这是一条只有图片的评论——就像这条视频点赞最多的那条！没有文字，所以跳过语言检查。',en:'This is a picture-only comment, just like the most-liked comment on this video! There is no text, so the language check is skipped.'}];}
  else{S.langResult=langCheck(val);
    if(S.commentImg)S.langResult.push({lv:'good',cn:'亮点：配了图片，评论更生动，也更像真实的小红书评论。',en:'Highlight: you added a picture, so the comment is livelier and more like a real Xiaohongshu comment.'});}
  renderLangCheck(S.langResult);save();
  var nWarn=S.langResult.filter(function(r){return r.lv==='warn';}).length;
  if(nWarn)guideSay('think','第一步有 '+nWarn+' 个地方可以改一改。改完再检查一次吧！','Dimension 1 found '+nWarn+' thing(s) to fix. Revise and check again!',7000);
  else guideSay('happy','语言检查通过！再看第二步：放在评论区合适吗？','Language check passed! Now step 2: is it appropriate in the comment section?',7000);
  document.getElementById('check-comment-btn').textContent='修改后重新检查 Check again →';
  var checked=Object.values(S.checkedItems).filter(Boolean).length;
  document.getElementById('comment-insight').innerHTML=makeCnEnBlock(
    '说视频里一个具体的地方，说点新的（像谁？一个问题），加个表情。',
    'Point to one moment in the video, add something new (who he looks like, a question), and add an emoji.');
  document.getElementById('comment-result').style.display='block';
  if(!S.commentFansGiven){S.commentFansGiven=true;addFans(30);}
  pgSet('s-write',2);
}
function showWriteSummary(){show('s-write-summary');}
function finishL2(){
  S.l2Done=true;save();
  document.getElementById('re').innerHTML=MARK_CHECK;
  document.getElementById('rt2').textContent='Lesson 4 完成！';
  setCnEn(document.getElementById('rs2'),'你已经走完了「理解 → 发帖 → 评论」三步。',"You've gone through understand, post, and comment.");
  document.getElementById('sco').textContent='';document.getElementById('scol').textContent='';
  document.getElementById('fan-total').textContent=S.fans;
  document.getElementById('r-insight').innerHTML=makeCnEnBlock(
    '你会看、会发、也会评论了。接下来，在真实的小红书上试一试！',
    'You can now read, post and comment. Next, try it on real Xiaohongshu!');
  document.getElementById('r-next').hidden=true;document.getElementById('r-back').className='pbtn';renderHub();show('s-result');
}
function retryRound(){
  document.getElementById('dm-between').style.display='none';
  document.getElementById('dm-caught').textContent='0';
  document.getElementById('dm-fill').style.width='0%';
  document.getElementById('danmu-screen').innerHTML='';
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  document.getElementById('dm-btn').style.display='block';
}
function backToHub(){
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  renderHub();show('s-hub');

}

// ── TEACHER JUMPS ─────────────────────────────────────────────
function tJump(where){
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  var badge=document.getElementById('lvbadge');
  if(where==='l1'){goWatch();}
  else if(where==='quiz'){badge.textContent='理解 Understand';startQuiz();}
  else if(where==='staging'){badge.textContent='理解 Understand';goStaging();}
  else if(where==='modes'){badge.textContent='理解 Understand';goModes();}
  else if(where==='choices'){goChoices();}
  else if(where==='cmp'){goCmp();}
  else if(where==='plan'){goPlan();}
  else if(where==='aud'){goAud();}
  else if(where.indexOf('dm')===0){
    var r=parseInt(where.slice(2),10);badge.textContent='评论 Comment';
    initDanmu();S.dmRound=r;resetDmWrong(r);
    document.getElementById('dm-round').textContent=r+1;
    document.getElementById('dm-task-banner').innerHTML=makeInsBlock(dmRounds[r].task,dmRounds[r].task_en);
    show('s-l2');
  }
  else if(where==='write'){badge.textContent='评论 Comment';goWriteComment();}
  else if(where==='likes'){goLikes();}
  else if(where==='postintro'){goPostIntro();}
  else if(where==='post'){goPost();}
  else if(where==='peer'){goPeer();}
  else if(where==='reply'){badge.textContent='评论 Comment';goReply();}
  else if(where==='report'){showReport();}
}

// ── ENGLISH GLOSS TOGGLE (danmu) ──────────────────────────────
var glossOn=window.innerWidth>520;
try{var gp=localStorage.getItem('navcsm-gloss');if(gp!==null)glossOn=gp==='1';}catch(e){}
function applyGloss(){
  document.body.classList.toggle('no-gloss',!glossOn);
  var gb=document.getElementById('gloss-btn');gb.textContent='English translation: '+(glossOn?'On':'Off');gb.setAttribute('aria-pressed',glossOn?'true':'false');
}
function toggleGloss(){glossOn=!glossOn;try{localStorage.setItem('navcsm-gloss',glossOn?'1':'0');}catch(e){}applyGloss();}

// ── LEARNING RECORD (screenshot / print) ──────────────────────
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

function showReport(){
  document.getElementById('lvbadge').textContent='我的 Me';S.newBadge=false;checkBadges();S.newBadge=false;save();tabDot();
  document.getElementById('me-prog').innerHTML=progHtml();document.getElementById('me-tools').innerHTML=toolsHtml();
  document.getElementById('stu-name').value=S.name||'';var mn=document.getElementById('me-name-s');if(mn)mn.textContent=S.name||'我的学习';
  var d=new Date();
  document.getElementById('rep-date').textContent='铁蛋儿Tyler「我的新形象有没有很惊艳」 · '
    +d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  var na=function(cn,en){return '<div class="rep-na">'+cn+' <span class="en-auto">'+en+'</span></div>';};
  var btn=function(label,act,primary){return '<button type="button" class="'+(primary?'pbtn':'sbtn')+' rep-btn" onclick="'+act+'">'+label+'</button>';};
  var link=function(label,url){return url?'<a class="sbtn rep-btn" href="'+escAttr(url)+'" target="_blank" rel="noopener"'+'>'+label+'</a>':'';};
  var h='';
  // 1. Genre learned
  var qAnswered=S.qResults&&S.qResults.filter(function(x){return x!==undefined&&x!==null;}).length;
  h+='<div class="rep-sec"><div class="rep-k">1 · 我学习的帖子类型 <span class="en-auto">The post type I learned</span></div>'
    +'<div class="rep-h"><div class="rep-title">挑战类视频 <span class="en-auto">Challenge video</span></div>'+(stagingDone()?'<div class="rep-score">已学完 ✓</div>':'')+'</div>'
    +'<div class="rep-flow">打招呼 → 动机 → 挑战设定 → 准备 → 挑战过程 ×N → 结果</div>'
    +'<div class="rep-row"><span>例子：铁蛋儿「我的新形象有没有很惊艳」</span></div>'
    +'<div class="rep-row"><span style="flex:1">理解题 Questions</span><span>'+(qAnswered?S.qScore+' / '+Qs.length:'<span class="rep-na">未完成</span>')+'</span></div>'
    +'<div class="rep-row"><span style="flex:1">视频结构 Video structure</span><span>'+(S.stageCorrect!==null&&S.stageCorrect!==undefined?S.stageCorrect+' / '+stageData.length:'<span class="rep-na">未完成</span>')+'</span></div>'
    +'<div class="rep-acts">'+link('看视频 Watch',VIDEO_URL)+(stagingDone()?btn('复习结构 Review the stages','showStagingSummary()'):'')+'</div></div>';
  // 2. My post
  var PP=S.post||{},hasNote=!!(PP.title||PP.greet||PP.hook||PP.setup||PP.make||PP.test||PP.result);
  h+='<div class="rep-sec"><div class="rep-k">2 · 我的发布 <span class="en-auto">My post</span></div>';
  if(!hasNote)h+=na('还没有视频笔记。','No video note yet.')+'<div class="rep-acts">'+btn('去做视频笔记 Make a video note →','backToHub()')+'</div>';
  else{
    var body=postBody(PP).replace(/\n\n/g,'\n');if(body.length>140)body=body.slice(0,140)+'……';
    h+='<div class="rep-h"><div class="rep-title">「'+esc(PP.title||'（还没有标题）')+'」</div><div class="rep-score">'+(S.postDone?'已发到班级墙 ✓':'还没发布')+'</div></div>'
      +'<div class="rep-row" style="border-top:none;padding-top:0;color:#776151"><span>'+'视频笔记 Video note'+'</span></div>'
      +'<div class="rep-quote">'+esc(body)+'</div>'
      +'<div class="rep-acts">'+link('在班级墙查看 Open the class wall',PADLET_URL)+btn('修改 Edit','tJump(\'post\')')+'</div>';
  }
  h+='</div>';
  // 3. My comments
  h+='<div class="rep-sec"><div class="rep-k">3 · 我的评论 <span class="en-auto">My comments</span></div>';
  h+='<div class="rep-title" style="margin-bottom:6px">对铁蛋视频的评论 <span class="en-auto">On Tyler\u0027s video</span></div>';
  if(S.formDone&&!S.comment&&!S.commentImg)h+='<div class="rep-row" style="border-top:none"><span class="rep-ok">✓</span><span>评论和回复已在问卷里提交 Submitted in the form</span></div>';
  else if(!S.comment&&!S.commentImg)h+=na('还没有写评论。','No comment yet.');
  else h+='<div class="rep-quote">'+esc(S.comment||'')+(S.commentImg?'<img src="'+S.commentImg+'" alt="评论图片" style="display:block;max-width:160px;border-radius:8px;margin-top:6px">':'')+'</div>';
  if(S.reply&&S.replyTo){var rc=rcById(S.replyTo);h+='<div class="rep-row" style="border-top:none;color:#776151"><span>我的回复 · 回复 '+esc(rc.who)+'「'+esc(rc.cn)+'」</span></div><div class="rep-quote">'+esc(S.reply)+'</div>';}
  h+='<div class="rep-acts">'+(S.formDone?link('打开问卷 Open the form',SURVEY_URL):(S.comment||S.commentImg)?btn('查看评论区 See the comments','tJump(\'reply\')'):btn('去写评论 Write a comment →','tJump(\'write\')'))+'</div>';
  h+='<div class="rep-title" style="margin:14px 0 6px">对同学的评论 <span class="en-auto">On classmates\u0027 posts</span></div>'
    +(S.peerDone?'<div class="rep-row" style="border-top:none"><span class="rep-ok">✓</span><span>已给至少两位同学写了评论 Commented on at least two classmates</span></div>':na('还没有给同学评论。','Not yet.'))
    +'<div class="rep-acts">'+link('在班级墙查看 Open the class wall',PADLET_URL)+'</div>';
  h+='</div>';
  document.getElementById('rep-body').innerHTML=h;
  show('s-report');
}




// ── DANMU SPEED SLIDER ───────────────────────────────────────
var DM_SPEEDS=[19000,16000,13000,10000,7500]; // ms to cross the screen: 很慢 → 很快
var DM_SPEED_NAMES=['很慢','慢','中','快','很快'];
var dmSpeed=3;
try{var sp=parseInt(localStorage.getItem('navcsm-speed'),10);if(sp>=1&&sp<=5)dmSpeed=sp;}catch(e){}
function dmDur(){return DM_SPEEDS[dmSpeed-1];}
function setDmSpeed(v){
  dmSpeed=Math.max(1,Math.min(5,parseInt(v,10)||3));
  try{localStorage.setItem('navcsm-speed',dmSpeed);}catch(e){}
  var r=document.getElementById('dm-speed'),t=document.getElementById('dm-speed-val');
  if(r){r.value=dmSpeed;r.setAttribute('aria-valuetext',DM_SPEED_NAMES[dmSpeed-1]);r.style.setProperty('--pct',((dmSpeed-1)/4*100)+'%');}
  if(t)t.textContent=DM_SPEED_NAMES[dmSpeed-1];
  retimeDanmu();
}
// Apply a new speed to the danmu already on screen, right away (not only to the next ones).
function retimeDanmu(){
  var scr=document.getElementById('danmu-screen');if(!scr)return;
  var W=scr.offsetWidth||400,full=W+10+300,dur=dmDur();
  scr.querySelectorAll('.danmu-item').forEach(function(el){
    var x=parseFloat(getComputedStyle(el).left);if(isNaN(x)||x<=-299)return;
    el.style.transition='none';el.style.left=x+'px';void el.offsetWidth;
    el.style.transition='left '+Math.max(50,Math.round(dur*(x+300)/full))+'ms linear';el.style.left='-300px';
  });
}

// ── SOUND EFFECTS (off by default) ───────────────────────────
var soundOn=false;
try{soundOn=localStorage.getItem('navcsm-sound')==='1';}catch(e){}
var audioCtx=null;
function ac(){if(!audioCtx){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;audioCtx=new C();}if(audioCtx.state==='suspended')audioCtx.resume();return audioCtx;}
function tone(c,type,f1,f2,t0,dur,vol){
  var o=c.createOscillator(),g=c.createGain();o.type=type;
  o.frequency.setValueAtTime(f1,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);
  g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+0.015);g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  o.connect(g);g.connect(c.destination);o.start(t0);o.stop(t0+dur+0.02);return o;
}
function playJudge(ok){
  if(!soundOn)return;var c=ac();if(!c)return;var t=c.currentTime;
  if(ok){ // 「绝了」: bright two-note chime
    tone(c,'sine',1046.5,0,t,0.16,0.18);tone(c,'sine',1568,0,t+0.09,0.28,0.16);tone(c,'triangle',2093,0,t+0.09,0.18,0.05);
  } else { // 「emmm」: low, wobbly "hmm"
    var o=tone(c,'triangle',220,165,t,0.42,0.16);
    var l=c.createOscillator(),lg=c.createGain();l.frequency.value=9;lg.gain.value=10;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+0.44);
  }
}
function setSoundBtn(){
  var b=document.getElementById('sound-btn');if(!b)return;
  b.setAttribute('aria-pressed',soundOn?'true':'false');
  b.setAttribute('aria-label',soundOn?'音效：开（点击关闭） Sound on (tap to turn off)':'音效：关（点击打开） Sound off (tap to turn on)');
  b.innerHTML=(soundOn
    ?'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"></path></svg>'
    :'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"></path><path d="M16 9l5 6M21 9l-5 6"></path></svg>')
    +'<span>'+(soundOn?'音效 开':'音效 关')+'</span>';
  b.classList.toggle('on',soundOn);
}
function toggleSound(){soundOn=!soundOn;try{localStorage.setItem('navcsm-sound',soundOn?'1':'0');}catch(e){}setSoundBtn();if(soundOn)playJudge(true);}

// ── MICRO-INTERACTIONS ────────────────────────────────────────
var FX_OK=!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
var FX_COLORS=['#C1572D','#D48846','#436139','#395C61','#EBBBA8'];
var FX_WORDS=['赞','哈','6','好','绝','爱','+1','酷'];
var FX_HEART='<svg viewBox="0 0 24 24" width="18" height="18"><circle cx="12.00" cy="6.80" r="4.6" fill="currentColor"></circle><circle cx="16.95" cy="10.39" r="4.6" fill="currentColor"></circle><circle cx="15.06" cy="16.21" r="4.6" fill="currentColor"></circle><circle cx="8.94" cy="16.21" r="4.6" fill="currentColor"></circle><circle cx="7.05" cy="10.39" r="4.6" fill="currentColor"></circle><circle cx="12" cy="12" r="2.6" fill="#E8BF9C"></circle></svg>';
var fxLast=-1;
function fxLayer(){var l=document.getElementById('fx-layer');if(!l){l=document.createElement('div');l.id='fx-layer';l.setAttribute('aria-hidden','true');document.body.appendChild(l);}return l;}
function fxEl(cls,x,y,html){var e=document.createElement('div');e.className='fx '+cls;if(html)e.innerHTML=html;e.style.left=x+'px';e.style.top=y+'px';fxLayer().appendChild(e);return e;}
function fxRun(e,frames,ms,easing){if(!e.animate){e.remove();return;}var a=e.animate(frames,{duration:ms,easing:easing||'cubic-bezier(.2,.7,.3,1)',fill:'forwards'});a.onfinish=function(){e.remove();};}
function rnd(a,b){return a+Math.random()*(b-a);}
function tapFx(x,y){
  if(!FX_OK)return;
  // one unified tap effect: a plum blossom (梅花) blooms, then a few petals drift away
  var m=fxEl('fx-heart',x-9,y-9,FX_HEART);m.style.color='#C1572D';
  fxRun(m,[{transform:'scale(.2) rotate(-40deg)',opacity:0},{transform:'scale(1.9) rotate(10deg)',opacity:1,offset:.35},{transform:'scale(1.7) rotate(20deg)',opacity:1,offset:.7},{transform:'scale(1.8) rotate(30deg) translateY(-6px)',opacity:0}],750);
  var PLUM=['#E6AA92','#F0C8B8','#E6AA92'];
  for(var j=0;j<3;j++){var h=fxEl('fx-heart',x-9,y-9,FX_HEART);h.style.color=PLUM[j];
    var ang=(j/3)*Math.PI*2+rnd(-.4,.4),d=rnd(26,40),rt=rnd(120,260)*(j%2?-1:1);
    fxRun(h,[{transform:'translate(0,0) scale(.2)',opacity:0},{transform:'translate('+Math.cos(ang)*d*.5+'px,'+Math.sin(ang)*d*.5+'px) scale(.55) rotate('+rt*.4+'deg)',opacity:1,offset:.3},{transform:'translate('+Math.cos(ang)*d+'px,'+(Math.sin(ang)*d+18)+'px) scale(.4) rotate('+rt+'deg)',opacity:0}],800+j*80);}
}
function confetti(x,y,count){
  if(!FX_OK)return;
  for(var i=0;i<(count||22);i++){var e=fxEl('fx-conf',x,y);e.style.background=FX_COLORS[i%FX_COLORS.length];
    var dx=rnd(-150,40),up=rnd(90,190),rot=rnd(-540,540);
    fxRun(e,[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+dx*.6+'px,-'+up+'px) rotate('+rot/2+'deg)',opacity:1,offset:.45},{transform:'translate('+dx+'px,'+rnd(-40,60)+'px) rotate('+rot+'deg)',opacity:0}],rnd(1000,1500),'cubic-bezier(.15,.6,.4,1)');}
}
function confettiFromGuide(){var a=document.getElementById('guide-av');if(!a)return;var r=a.getBoundingClientRect();confetti(r.left+r.width/2,r.top+10,26);}
var fxJudged=null;
function fxJudge(ok){fxJudged=!!ok;}
function judgeFx(ok,x,y){if(typeof ollie==='function')ollie(ok?'yay':'toy');
  playJudge(ok);
  // no floating words: Ollie's reaction is the feedback
}
document.addEventListener('click',function(e){
  fxJudged=null;
  var x=e.clientX,y=e.clientY;
  if(!x&&!y&&e.target&&e.target.getBoundingClientRect){var r=e.target.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2;}
  setTimeout(function(){if(fxJudged===null)tapFx(x,y);else judgeFx(fxJudged,x,y);fxJudged=null;},0);
},true);

// little 奥莉 walking along the matching lines
var walkRaf=null;
function walkerAt(path,t){
  var w=document.getElementById('walker');if(!w||!path)return;
  var L=path.getTotalLength();if(!L){w.style.display='none';return;}
  var pt=path.getPointAtLength(L*t);w.style.display='block';w.style.transform='translate('+(pt.x-14)+'px,'+(pt.y-24)+'px)';
}
function walkerHide(){cancelAnimationFrame(walkRaf);walkRaf=null;var w=document.getElementById('walker');if(w)w.style.display='none';}
function walkerLoop(){ // while dragging: walk from the label toward the pointer, again and again
  cancelAnimationFrame(walkRaf);
  (function step(){if(!isDragging){walkerHide();return;}var p=document.getElementById('preview-path');if(p)walkerAt(p,(performance.now()%1100)/1100);walkRaf=requestAnimationFrame(step);})();
}
function walkerOnce(lblId){ // after connecting: walk the whole new line once
  var svg=document.getElementById('match-svg');
  if(!FX_OK||getComputedStyle(svg).display==='none'){var seg=document.getElementById('seg-'+matchState[lblId]);if(seg){var r=seg.getBoundingClientRect();tapFx(r.left+r.width/2,r.top+r.height/2);}return;}
  var path=svg.querySelector('path[data-lbl="'+lblId+'"]');if(!path)return;
  cancelAnimationFrame(walkRaf);var t0=performance.now();
  (function step(now){var t=Math.min(1,(now-t0)/800);walkerAt(path,t);if(t<1)walkRaf=requestAnimationFrame(step);else setTimeout(walkerHide,250);})(t0);
}

var VOCAB=[{"w": "染头发", "py": "rǎn tóufa", "en": "to dye one's hair", "c": "v"}, {"w": "染发", "py": "rǎnfà", "en": "to dye hair", "c": "v"}, {"w": "头发", "py": "tóufa", "en": "hair", "c": "v"}, {"w": "画眉毛", "py": "huà méimao", "en": "to draw/pencil in eyebrows", "c": "v"}, {"w": "画眉", "py": "huà méi", "en": "to draw eyebrows", "c": "v"}, {"w": "眉毛", "py": "méimao", "en": "eyebrows", "c": "v"}, {"w": "左眉", "py": "zuǒ méi", "en": "left eyebrow", "c": "c"}, {"w": "美瞳", "py": "měitóng", "en": "coloured contact lenses", "c": "v"}, {"w": "隐形眼镜", "py": "yǐnxíng yǎnjìng", "en": "contact lenses", "c": "c"}, {"w": "造型", "py": "zàoxíng", "en": "look; styling", "c": "v"}, {"w": "变装", "py": "biànzhuāng", "en": "makeover; transformation", "c": "v"}, {"w": "打扮", "py": "dǎban", "en": "to dress up; one's look", "c": "c"}, {"w": "外国人", "py": "wàiguórén", "en": "foreigner", "c": "v"}, {"w": "老外", "py": "lǎowài", "en": "foreigner (colloquial)", "c": "c"}, {"w": "粉丝", "py": "fěnsī", "en": "fans; followers", "c": "p"}, {"w": "认出来", "py": "rèn chūlai", "en": "to recognise (someone)", "c": "v"}, {"w": "认出", "py": "rènchū", "en": "to recognise", "c": "v"}, {"w": "丈母娘", "py": "zhàngmuniáng", "en": "mother-in-law (wife's mother)", "c": "v"}, {"w": "儿子", "py": "érzi", "en": "son", "c": "v"}, {"w": "女儿", "py": "nǚ'ér", "en": "daughter", "c": "v"}, {"w": "小区", "py": "xiǎoqū", "en": "residential neighbourhood", "c": "v"}, {"w": "惊艳", "py": "jīngyàn", "en": "stunning; amazing (looks)", "c": "v"}, {"w": "惊讶", "py": "jīngyà", "en": "surprised", "c": "v"}, {"w": "惊喜", "py": "jīngxǐ", "en": "pleasant surprise", "c": "v"}, {"w": "以假乱真", "py": "yǐ jiǎ luàn zhēn", "en": "to pass off the fake as real", "c": "v"}, {"w": "融入", "py": "róngrù", "en": "to blend in; integrate", "c": "v"}, {"w": "实验", "py": "shíyàn", "en": "experiment", "c": "v"}, {"w": "普通话", "py": "pǔtōnghuà", "en": "Mandarin (standard Chinese)", "c": "c"}, {"w": "口音", "py": "kǒuyīn", "en": "accent", "c": "c"}, {"w": "大连话", "py": "Dàlián huà", "en": "Dalian dialect", "c": "c"}, {"w": "海蛎子味", "py": "hǎilìzi wèi", "en": "“oyster flavour” — a Dalian accent (slang)", "c": "c"}, {"w": "帅", "py": "shuài", "en": "handsome", "c": "c"}, {"w": "年轻", "py": "niánqīng", "en": "young", "c": "c"}, {"w": "高级", "py": "gāojí", "en": "classy; high-end", "c": "c"}, {"w": "显得", "py": "xiǎnde", "en": "to look; appear (+adj.)", "c": "c"}, {"w": "好看", "py": "hǎokàn", "en": "good-looking", "c": "c"}, {"w": "可爱", "py": "kě'ài", "en": "cute", "c": "c"}, {"w": "幸福", "py": "xìngfú", "en": "happy; blessed", "c": "c"}, {"w": "快乐", "py": "kuàilè", "en": "happy; joyful", "c": "c"}, {"w": "一家子", "py": "yì jiāzi", "en": "the whole family", "c": "c"}, {"w": "老公", "py": "lǎogōng", "en": "husband", "c": "c"}, {"w": "妻子", "py": "qīzi", "en": "wife", "c": "c"}, {"w": "逗死我了", "py": "dòu sǐ wǒ le", "en": "that's hilarious (lit. amusing me to death)", "c": "c"}, {"w": "创意", "py": "chuàngyì", "en": "creativity; creative idea", "c": "c"}, {"w": "别说", "py": "biéshuō", "en": "believe it or not; you know what", "c": "c"}, {"w": "肤色", "py": "fūsè", "en": "skin colour", "c": "c"}, {"w": "欧洲人", "py": "Ōuzhōurén", "en": "European (person)", "c": "c"}, {"w": "竟然", "py": "jìngrán", "en": "unexpectedly; actually", "c": "c"}, {"w": "无恶意", "py": "wú èyì", "en": "no offence meant", "c": "c"}, {"w": "听错", "py": "tīngcuò", "en": "to mishear", "c": "c"}, {"w": "下巴", "py": "xiàba", "en": "chin", "c": "c"}, {"w": "漩涡", "py": "xuánwō", "en": "swirl; whirlpool", "c": "c"}, {"w": "眼熟", "py": "yǎnshú", "en": "to look familiar", "c": "c"}, {"w": "安排", "py": "ānpái", "en": "to arrange", "c": "c"}, {"w": "马斯克", "py": "Mǎsīkè", "en": "(Elon) Musk", "c": "c"}, {"w": "费翔", "py": "Fèi Xiáng", "en": "Fei Xiang, a Chinese-American singer", "c": "c"}, {"w": "太6了", "py": "tài liù le", "en": "awesome (slang; “6” sounds like 溜 “smooth”)", "c": "c"}, {"w": "绝了", "py": "jué le", "en": "amazing; incredible (slang)", "c": "c"}, {"w": "表情包", "py": "biǎoqíngbāo", "en": "meme sticker", "c": "p"}, {"w": "表情", "py": "biǎoqíng", "en": "emoji; facial expression", "c": "p"}, {"w": "评论区", "py": "pínglùnqū", "en": "comment section", "c": "p"}, {"w": "评论", "py": "pínglùn", "en": "comment", "c": "p"}, {"w": "弹幕", "py": "dànmù", "en": "danmu — comments that fly across the video", "c": "p"}, {"w": "点赞", "py": "diǎnzàn", "en": "to like (a post)", "c": "p"}, {"w": "回复", "py": "huífù", "en": "reply", "c": "p"}, {"w": "博主", "py": "bózhǔ", "en": "blogger; content creator", "c": "p"}, {"w": "笔记", "py": "bǐjì", "en": "note (a Xiaohongshu post)", "c": "p"}, {"w": "话题标签", "py": "huàtí biāoqiān", "en": "hashtag", "c": "p"}, {"w": "标题", "py": "biāotí", "en": "title", "c": "p"}, {"w": "封面", "py": "fēngmiàn", "en": "cover image", "c": "p"}, {"w": "爆款", "py": "bàokuǎn", "en": "viral hit", "c": "p"}, {"w": "互动", "py": "hùdòng", "en": "interaction", "c": "p"}, {"w": "视频", "py": "shìpín", "en": "video", "c": "p"}, {"w": "体裁", "py": "tǐcái", "en": "genre", "c": "l"}, {"w": "背景", "py": "bèijǐng", "en": "background; orientation", "c": "l"}, {"w": "反应", "py": "fǎnyìng", "en": "reaction", "c": "l"}, {"w": "结构", "py": "jiégòu", "en": "structure", "c": "l"}, {"w": "得体", "py": "détǐ", "en": "appropriate (for the situation)", "c": "l"}, {"w": "真诚", "py": "zhēnchéng", "en": "sincere", "c": "l"}, {"w": "具体", "py": "jùtǐ", "en": "specific", "c": "l"}, {"w": "挑战", "py": "tiǎozhàn", "en": "challenge; to take on a challenge", "c": "p"}, {"w": "留言", "py": "liúyán", "en": "comment; to leave a message", "c": "p"}, {"w": "小助手", "py": "xiǎo zhùshǒu", "en": "little helper; assistant", "c": "v"}, {"w": "上线", "py": "shàngxiàn", "en": "to come online (here: the assistant arrives)", "c": "p"}, {"w": "立体感", "py": "lìtǐgǎn", "en": "three-dimensional look; well-defined features", "c": "c"}, {"w": "挺帅的", "py": "tǐng shuài de", "en": "pretty handsome", "c": "c"}, {"w": "妻管严", "py": "qīguǎnyán", "en": "henpecked husband (joke; pun on 气管炎 “bronchitis”)", "c": "v"}, {"w": "办事办全套", "py": "bànshì bàn quántào", "en": "if you do it, do the whole thing", "c": "v"}, {"w": "伪装失败", "py": "wěizhuāng shībài", "en": "disguise failed", "c": "v"}, {"w": "伪装", "py": "wěizhuāng", "en": "disguise; to disguise", "c": "v"}, {"w": "改造", "py": "gǎizào", "en": "to transform; makeover", "c": "l"}, {"w": "实地", "py": "shídì", "en": "on the spot; in the real setting", "c": "l"}, {"w": "检验", "py": "jiǎnyàn", "en": "to test; to check", "c": "l"}, {"w": "字幕", "py": "zìmù", "en": "subtitles; on-screen text", "c": "p"}, {"w": "点题", "py": "diǎntí", "en": "to state the main point", "c": "l"}, {"w": "引子", "py": "yǐnzi", "en": "opening; hook", "c": "l"}];
var VOCAB_CATS={"v": "视频里的词 From the video", "c": "评论里的词 From the comments", "p": "平台用语 Platform words", "l": "学习用语 Learning terms"};
var GRAMMAR=[{"t": "今天我就……，看看……", "te": "Stating a challenge", "d": "“就”表示下了决心；“看看”后面接想知道的结果。", "de": "就 shows determination; 看看 + clause = to see whether…", "ex": "今天我就把头发染黑，看看家人能不能认出我。"}, {"t": "像 / 不像；看起来像……吗？", "te": "Asking whether it passes", "d": "用来问别人、也用来评价：变了以后像不像。", "de": "Used to ask others, or to judge, whether the new look passes.", "ex": "我看起来像中国人吗？ · 不像，一看就是铁蛋。"}, {"t": "动词 + 得 + 程度", "te": "Verb + 得 + degree", "d": "说明一个动作做得怎么样。", "de": "Describes how well an action is done.", "ex": "中文说得也太溜了吧 · 说得很好"}, {"t": "程度副词放在前面", "te": "Degree adverbs go first", "d": "“很、非常、挺、特别”放在动词或形容词前面。", "de": "很/非常/挺/特别 go before the verb or adjective.", "ex": "别说还真挺帅的 · 我很喜欢（不说“我喜欢很”）"}, {"t": "太……了", "te": "太 … 了 (exclamation)", "d": "表示程度很高，口语里常带感叹。", "de": "Expresses a high degree, usually as an exclamation.", "ex": "这普通话太可以了 · 大连话太6了"}, {"t": "说的对象放在前面", "te": "Topic first", "d": "先说“说的是什么”，再评价它。", "de": "Mention what you are talking about first, then comment on it.", "ex": "中文太好了（不说“太好了中文”）"}, {"t": "显得 + 形容词", "te": "显得 + adjective", "d": "表示“看起来……”。", "de": "“to look / appear …”", "ex": "黑色显得更高级了 · 染了黑头发显得更年轻了"}, {"t": "把 + 东西 + 动词 + 成……", "te": "把 … V + 成 …", "d": "把一样东西变成另一个样子。", "de": "Turn something into something else.", "ex": "把头发染成黑色"}, {"t": "还是", "te": "还是 (still)", "d": "表示情况没有改变。", "de": "The situation has not changed; “still”.", "ex": "还是像老外，头发改变也没用"}, {"t": "连……都……", "te": "连 … 都 … (even …)", "d": "举一个最不可能的例子，意思是“连这个都……”。", "de": "Emphasises an extreme case: “even …”.", "ex": "连家人都没认出他"}, {"t": "认出（来）/ 认不出", "te": "Resultative: 认出 / 认不出", "d": "动词 + 出（来）表示“能认出来”；“认不出”表示做不到。", "de": "Verb + 出(来) = manage to identify; 认不出 = can't recognise.", "ex": "家人能不能认出他？"}];

// ── TAP-A-WORD GLOSSES ───────────────────────────────────────
var VMAP={};VOCAB.forEach(function(v){VMAP[v.w]=v;});
var DMAX=1;Object.keys(DICT).forEach(function(k){if(k.length>DMAX)DMAX=k.length;});VOCAB.forEach(function(v){if(v.w.length>DMAX)DMAX=v.w.length;});if(DMAX>8)DMAX=8;
function getEntry(w){if(VMAP[w])return VMAP[w];var d=DICT[w];if(!d){var vw=typeof VWORDS!=='undefined'&&VWORDS[w];if(vw)return {w:w,py:vw[0],en:vw[1]};var m=S.myWords&&S.myWords[w];return m?{w:w,py:m.py||'',en:m.en||''}:null;}var k=d.indexOf('|');return {w:w,py:d.slice(0,k),en:d.slice(k+1)};}
function hasWord(w){return !!(VMAP[w]||DICT[w]||(typeof VWORDS!=='undefined'&&VWORDS[w])||(S.myWords&&S.myWords[w]));}
var VSKIP='.vd-stage,.video-shelf-title,.vt-head,.pg-home,#prac-wb,#prac-tools,#prac-list,#hub-cards .lv-hd,.pg-hd,.hb-unit,.hb-cont,.hb-wk,.mk-tools,.mk-list,.me-rec summary,#wb,.wb-sheet,.fc-btns,.fc-tag,.fc-py,.fc-reveal,.vd-steps,.vd-list,.vd-qk,.vd-pz,#pop,.qk-ring,.rd-known,.td,.bd-ans,.bd-bank,.dc-row,.dc-more,.sh-box,.bd-en,.tw,.wk-weeks,.wk-src,.wk-who,.wk-words,.wk-sh,.wk-hint,.wk-links,.rd-opt,.ch-top,.ch-acts,#s-paste,.me-card,.rd-sp,.rd-tools,.rd-opts,.rd-qk,.rd-fb,.lv-card,.qk-row,.tasknav,#s-games,.pr-prompt .cd-w,.pr-opts,.pr-tile,.pr-deck,.pr-go,.pr-new,.pr-ask,.why-en,.why-tag,.why-box,.mode-btns,.like-bars,.voice-pick,.lp-mini,.u-top,.u-go,.hh-t,#xhs-q,.lp-hint,.fullen-btn,.p-sec,.p-lbl,.unit-name,.unit-k,.unit-all,.units-row,.nc-cover,.en-auto,button:not(.opt):not(.why-opt),a,label,input,textarea,select,script,style,svg,[onclick]:not(.opt),.vw,.en-txt,.en-tog,.en-inline,.danmu-item,.match-lbl,.match-seg,.lk-card,.rp-opt,.check-item,.fmt-opt,.tag-chip,.emo,.fx,#vpop,#tour,.lvbadge,.chip,.task-item,.rep-quote,.f-mine,.sf-val,.nc-text-body,.nc-title,.fbar,#fanbox,.qdots';
var lookupOn=true;try{lookupOn=localStorage.getItem('navcsm-lookup')!=='0';}catch(e){}
var HAN=/[一-鿿]/;
function segText(t){
  var out=[],buf='',i=0;
  while(i<t.length){
    if(!HAN.test(t[i])){buf+=t[i];i++;continue;}
    var hit=null;
    for(var L=Math.min(DMAX,t.length-i);L>=1;L--){var w=t.substr(i,L);if(hasWord(w)){hit=w;break;}}
    if(!hit){buf+=t[i];i++;continue;}
    if(buf){out.push(buf);buf='';}
    out.push({w:hit});i+=hit.length;
  }
  if(buf)out.push(buf);
  return out;
}
function wrapVocab(root){
  if(!lookupOn||!root)return;
  var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    if(!n.nodeValue||!HAN.test(n.nodeValue))return NodeFilter.FILTER_REJECT;
    if(VWSEEN.get(n)===n.nodeValue)return NodeFilter.FILTER_REJECT;
    var p=n.parentElement;if(!p||p.closest(VSKIP)){VWSEEN.set(n,n.nodeValue);return NodeFilter.FILTER_REJECT;}
    return NodeFilter.FILTER_ACCEPT;}});
  var nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
  nodes.forEach(function(n){
    var parts=segText(n.nodeValue);if(parts.length===1&&typeof parts[0]==='string'){VWSEEN.set(n,n.nodeValue);return;}
    var frag=document.createDocumentFragment();
    parts.forEach(function(x){
      if(typeof x==='string'){frag.appendChild(document.createTextNode(x));return;}
      var sp=document.createElement('span');sp.className='vw'+(VMAP[x.w]?' key':'');sp.textContent=x.w;sp.setAttribute('data-w',x.w);
      if(!sp.className.match(/key/)){}frag.appendChild(sp);
    });
    n.parentNode.replaceChild(frag,n);
  });
}
function unwrapVocab(){document.querySelectorAll('.vw').forEach(function(sp){sp.replaceWith(document.createTextNode(sp.textContent));});document.body.normalize();}
var vwTimer=null;
function scheduleWrap(){clearTimeout(vwTimer);vwTimer=setTimeout(function(){wrapVocab(document.querySelector('.g'));wrapVocab(document.getElementById('guide-bubble'));},120);}
function vocabSaved(){return S.vocabSaved||(S.vocabSaved=[]);}
function vocabSeen(){return S.vocabSeen||(S.vocabSeen=[]);}
// Word audio: native-speaker recordings (audio-cmn, CC BY-SA) where available; other words and the
// spoken sentences use a neural Mandarin voice generated offline with the site's own pinyin. Device voice = last resort.
var audTok=0,audCur=null,audUrlCache={},audFull={},AUD_FILE='audio-35ec5741.bin';
var VOICE='f';
try{if(localStorage.getItem('navcsm-voice')==='m')VOICE='m';}catch(e){}
function updateVoiceButtons(){
  document.querySelectorAll('.voice-opt').forEach(function(button){
    var active=button.getAttribute('data-v')===VOICE;
    button.classList.toggle('on',active);
    button.setAttribute('aria-checked',active?'true':'false');
  });
}
function setVoice(voice){
  if(voice!=='f'&&voice!=='m')return;
  if(voice!==VOICE){
    audTok++;
    if(audCur)audCur.pause();
  }
  VOICE=voice;
  try{localStorage.setItem('navcsm-voice',voice);}catch(e){}
  updateVoiceButtons();
}
function rangeBlob(file,range){
  var start=range[0],size=range[1],cacheKey=file+'|'+start+'|'+size;
  if(audUrlCache[cacheKey])return Promise.resolve(audUrlCache[cacheKey]);
  function saveClip(bytes){
    if(bytes.byteLength!==size)throw new Error('Invalid audio range');
    var url=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
    audUrlCache[cacheKey]=url;
    return url;
  }
  if(audFull[file])return Promise.resolve().then(function(){
    return saveClip(audFull[file].slice(start,start+size));
  });
  return fetch(file,{headers:{Range:'bytes='+start+'-'+(start+size-1)}}).then(function(response){
    if(!response.ok)throw new Error('Audio unavailable');
    return response.arrayBuffer().then(function(bytes){
      if(response.status===206)return saveClip(bytes);
      audFull[file]=bytes;
      return saveClip(bytes.slice(start,start+size));
    });
  });
}
function packedPronunciation(word,voice){
  var extra=EXTRA_PACK&&EXTRA_PACK[voice]&&EXTRA_PACK[voice][word];
  if(Array.isArray(extra))return rangeBlob(EXTRA_PACK.file,extra);
  if(EXTRA_AUD[voice]&&typeof EXTRA_AUD[voice][word]==='string'){
    return Promise.resolve(EXTRA_AUD[voice][word]);
  }
  var offsets=voice==='m'?AUD_M.o:AUD.o;
  var file=voice==='m'?AUD_M_FILE:AUD_FILE;
  var indexes=[['w',AUD.w],['t',AUD.t],['p',AUD.p]];
  for(var i=0;i<indexes.length;i++){
    var prefix=indexes[i][0],index=indexes[i][1][word],range=offsets[prefix+index];
    if(Array.isArray(range))return rangeBlob(file,range);
  }
  return Promise.reject(new Error('No packaged audio for this voice'));
}
function synthesizedPronunciation(word,voice){
  return fetch('./api/pronounce',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({text:word,voice:voice})
  }).then(function(response){
    if(!response.ok||!/^audio\/mpeg/i.test(response.headers.get('Content-Type')||'')){
      throw new Error('Online pronunciation unavailable');
    }
    return response.blob();
  }).then(function(blob){return URL.createObjectURL(blob);});
}
function playPronunciation(url,token,temporary){
  if(token!==audTok){
    if(temporary)URL.revokeObjectURL(url);
    return Promise.resolve();
  }
  var player=new Audio(url);
  audCur=player;
  if(temporary){
    // Keep the audio available until playback has loaded it or failed.
    var release=function(){URL.revokeObjectURL(url);};
    player.addEventListener('loadeddata',release,{once:true});
    player.addEventListener('error',release,{once:true});
    player.addEventListener('pause',release,{once:true});
  }
  return Promise.resolve(player.play()).catch(function(error){
    if(temporary)release();
    throw error;
  });
}
function copyXhsQ(b){var t=document.getElementById('xhs-q').textContent;
  var done=function(){b.textContent='已复制 Copied ✓';setTimeout(function(){b.textContent='复制 Copy';},2500);};
  var fallback=function(){var ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,t.length);
    var ok=false;try{ok=document.execCommand('copy');}catch(e){}document.body.removeChild(ta);
    if(ok)done();else{var r=document.createRange();r.selectNodeContents(document.getElementById('xhs-q'));var sel=getSelection();sel.removeAllRanges();sel.addRange(r);b.textContent='请长按复制 Hold to copy';}};
  try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done,fallback);return;}}catch(e){}
  fallback();}
function speak(word){
  word=String(word||'').trim();
  if(!word)return Promise.resolve();
  var token=++audTok,voice=VOICE;
  if(audCur)audCur.pause();
  if(location.protocol==='file:'){
    toast('请通过网站地址打开，再使用 AI 点读。','Open the course through its web address to listen.');
    return Promise.resolve();
  }
  return packedPronunciation(word,voice).then(function(url){
    return playPronunciation(url,token,false);
  }).catch(function(){
    if(token!==audTok)return;
    return synthesizedPronunciation(word,voice).then(function(url){
      return playPronunciation(url,token,true);
    });
  }).catch(function(){
    if(token===audTok)toast('这个词的 AI '+(voice==='m'?'男声':'女声')+'暂时不可用。','This word is currently unavailable in the selected AI voice.');
  });
}
function openVocab(sp){
  var w=sp.getAttribute('data-w'),v=getEntry(w);if(!v)return;
  var pop=document.getElementById('vpop');var saved=vocabSaved().indexOf(w)>=0;
  pop.innerHTML='<div class="vp-top"><span class="vp-w">'+esc(w)+'</span>'
    +'<button type="button" class="vp-say" aria-label="读一读 Listen" onclick="speak(\''+w+'\')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path></svg></button>'
    +'<button type="button" class="vp-x" aria-label="关闭 Close" onclick="closeVocab()">×</button></div>'
    +'<div class="vp-py">'+esc(v.py)+'</div><div class="vp-en">'+esc(v.en||'—')+'</div>'+(VMAP[w]?'<div class="vp-key">重要词 Key word</div>':'')
    +'<div class="voice-pick vp-voices" role="radiogroup" aria-label="AI 点读声音 AI pronunciation voice"><button type="button" role="radio" class="voice-opt" data-v="f">AI 女声 <i class="en-auto">Female</i></button><button type="button" role="radio" class="voice-opt" data-v="m">AI 男声 <i class="en-auto">Male</i></button></div>'
    +'<div class="vp-act"><button type="button" class="vp-star'+(saved?' on':'')+'" onclick="toggleSaveWord(\''+w+'\',this)">'+(saved?'★ 已加入生词本':'☆ 加入生词本 Save to my words')+'</button>'
    +'<button type="button" class="vp-link" onclick="closeVocab();goVocab()">生词本 My words →</button></div>';
  pop.querySelectorAll('.vp-voices .voice-opt').forEach(function(button){
    button.onclick=function(){setVoice(button.getAttribute('data-v'));speak(w);};
  });
  updateVoiceButtons();
  pop.hidden=false;
  var r=sp.getBoundingClientRect(),pw=Math.min(280,window.innerWidth-24);pop.style.width=pw+'px';
  var left=Math.max(12,Math.min(window.innerWidth-pw-12,r.left+r.width/2-pw/2));
  pop.style.left=left+'px';
  var below=r.bottom+10,ph=pop.offsetHeight;
  pop.style.top=((below+ph>window.innerHeight-8)?Math.max(8,r.top-ph-10):below)+'px';
  document.querySelectorAll('.vw.act').forEach(function(x){x.classList.remove('act');});sp.classList.add('act');
}
function closeVocab(){var p=document.getElementById('vpop');if(p)p.hidden=true;document.querySelectorAll('.vw.act').forEach(function(x){x.classList.remove('act');});}
function toggleSaveWord(w,btn){var L=vocabSaved(),i=L.indexOf(w);if(i>=0)L.splice(i,1);else L.unshift(w);save();
  if(btn){var on=L.indexOf(w)>=0;btn.classList.toggle('on',on);btn.textContent=on?'★ 已加入生词本':'☆ 加入生词本 Save to my words';}
  if(document.getElementById('s-vocab').classList.contains('on'))renderVocab();}
document.addEventListener('click',function(e){
  var sp=e.target.closest&&e.target.closest('.vw');
  if(sp){var op=sp.closest('.opt,.why-opt');
    if(op&&!op.classList.contains('dis')&&!op.disabled){
      if(lpFired){lpFired=false;e.stopPropagation();e.preventDefault();return;}
      closeVocab();return;}            // short tap on an unanswered option = choose the option
    e.stopPropagation();openVocab(sp);return;}
  if(!e.target.closest('#vpop'))closeVocab();
},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeVocab();});
// Long-press a word inside an answer option to see its meaning (a short tap chooses the option).
var lpTimer=null,lpFired=false,lpXY=null;
function lpUsed(){try{return localStorage.getItem('navcsm-lp-used')==='1';}catch(e){return false;}}
function lpClear(){if(lpTimer){clearTimeout(lpTimer);lpTimer=null;}document.querySelectorAll('.lp-press').forEach(function(x){x.classList.remove('lp-press');});}
document.addEventListener('pointerdown',function(e){
  var sp=e.target.closest&&e.target.closest(':is(.opt,.why-opt) .vw');lpClear();lpFired=false;
  if(!sp)return;var op=sp.closest('.opt,.why-opt');if(op.classList.contains('dis')||op.disabled)return;
  lpXY=[e.clientX,e.clientY];sp.classList.add('lp-press');
  lpTimer=setTimeout(function(){lpTimer=null;lpFired=true;sp.classList.remove('lp-press');openVocab(sp);try{localStorage.setItem('navcsm-lp-used','1');}catch(_){}try{navigator.vibrate&&navigator.vibrate(15);}catch(_){}},450);
},true);
document.addEventListener('pointermove',function(e){if(lpTimer&&lpXY&&(Math.abs(e.clientX-lpXY[0])>8||Math.abs(e.clientY-lpXY[1])>8))lpClear();},true);
document.addEventListener('pointerup',lpClear,true);document.addEventListener('pointercancel',lpClear,true);
document.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest(':is(.opt,.why-opt) .vw'))e.preventDefault();},true);
window.addEventListener('scroll',closeVocab,{passive:true});
function setLookup(on){lookupOn=on;try{localStorage.setItem('navcsm-lookup',on?'1':'0');}catch(e){}
  var b=document.getElementById('lookup-btn');if(b){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');b.querySelector('span').textContent=on?'查词 开':'查词 关';}
  if(on)scheduleWrap();else{closeVocab();unwrapVocab();}}

// ── VOCABULARY & GRAMMAR LIST ─────────────────────────────────
var vocabTab='mine';
function goVocab(){document.getElementById('lvbadge').textContent='生词本 Vocabulary';renderVocab();show('s-vocab');}
function setVocabTab(t){vocabTab=t;renderVocab();}
function vRowMine(v){
  return '<div class="v-row"><button type="button" class="v-say" aria-label="读 '+esc(v.w)+'" onclick="speak(\''+v.w+'\')">'+esc(v.w)+'</button><div class="v-body"><div class="v-py">'+esc(v.py)+'</div><div class="v-en">'+esc(v.en||'—')+'</div></div>'
   +'<button type="button" class="v-act ok" onclick="vLearned(\''+v.w+'\')">✓ 学会了 <span>Learned</span></button><button type="button" class="v-del" aria-label="删除 Delete" onclick="vDel(\''+v.w+'\')">✕</button></div>';}
function vLearned(w){dayLearn(w);var L=vocabSaved(),i=L.indexOf(w);if(i>=0)L.splice(i,1);S.learnedW=S.learnedW||[];if(S.learnedW.indexOf(w)<0)S.learnedW.unshift(w);logEv('learned',w);save();renderVocab();toast('学会了「'+w+'」！','Learned: '+w);}
function vDel(w){var L=vocabSaved(),i=L.indexOf(w);if(i>=0)L.splice(i,1);save();renderVocab();}
function vBack(w){var i=(S.learnedW||[]).indexOf(w);if(i>=0)S.learnedW.splice(i,1);var L=vocabSaved();if(L.indexOf(w)<0)L.unshift(w);save();renderVocab();}
function vRow(v){var on=vocabSaved().indexOf(v.w)>=0;
  return '<div class="v-row"><button type="button" class="v-say" aria-label="读 '+esc(v.w)+'" onclick="speak(\''+v.w+'\')">'+esc(v.w)+'</button><div class="v-body"><div class="v-py">'+esc(v.py)+'</div><div class="v-en">'+esc(v.en||'—')+'</div></div>'
   +'<button type="button" class="v-star'+(on?' on':'')+'" aria-label="'+(on?'移出生词本':'加入生词本')+'" onclick="toggleSaveWord(\''+v.w+'\')">'+(on?'★':'☆')+'</button></div>';}
function renderVocab(){
  ['mine','all','grammar','spoken'].forEach(function(t){var b=document.getElementById('vt-'+t);b.classList.toggle('on',t===vocabTab);b.setAttribute('aria-selected',t===vocabTab?'true':'false');});
  var h='';
  if(vocabTab==='mine'){
    var saved=vocabSaved().filter(hasWord),lw=(S.learnedW||[]).filter(hasWord);
    h+='<div class="v-sec">★ 我的生词 My words ('+saved.length+')</div>'+(saved.length?saved.map(function(w){return vRowMine(getEntry(w));}).join(''):'<div class="f-empty">还没有生词。点任何一个词，再点「☆」。<br>No words yet — tap any word, then ☆.</div>')
      +(lw.length?'<details class="v-learned"><summary>✓ 已学会 Learned ('+lw.length+')</summary>'+lw.map(function(w){var v=getEntry(w);return '<div class="v-row"><button type="button" class="v-say" onclick="speak(\''+v.w+'\')">'+esc(v.w)+'</button><div class="v-body"><div class="v-py">'+esc(v.py)+'</div><div class="v-en">'+esc(v.en||'—')+'</div></div><button type="button" class="v-act" onclick="vBack(\''+v.w+'\')">↩ 放回 <span>Put back</span></button></div>';}).join('')+'</details>':'');
  } else if(vocabTab==='all'){
    h+='<div class="v-note">老师挑出来的重要词。点 ☆ 可以加进你的生词本。 Key words picked by your teacher — tap ☆ to add one to your list.</div>';
    Object.keys(VOCAB_CATS).forEach(function(c){var L=VOCAB.filter(function(v){return v.c===c;});h+='<div class="v-sec">'+VOCAB_CATS[c]+' ('+L.length+')</div>'+L.map(vRow).join('');});
  } else if(vocabTab==='spoken'){
    h+=renderSpoken();
  } else {
    h+=GRAMMAR.map(function(g,i){return '<div class="g-card"><div class="g-t"><span class="g-n">'+(i+1)+'</span>'+esc(g.t)+' <span class="dim-en">'+esc(g.te)+'</span></div><div class="g-d" data-en="'+escAttr(g.de)+'">'+esc(g.d)+'</div><div class="g-ex">例 · '+esc(g.ex)+'</div></div>';}).join('');
  }
  document.getElementById('vocab-body').innerHTML=h;
}

// ── GUIDED TOURS (first visit + "?" button) ───────────────────
var TOURS={
 's-units':[
  {sel:'#home-units',cn:'每个单元学一种小红书帖子，单元之间不分先后。点「开始」进入练习。其他单元尚未推出，敬请期待。',en:'Each unit teaches one type of Xiaohongshu post; units can be done in any order. Tap “开始” to enter the practice. Other units are not out yet; stay tuned.'}
 ],
 's-home':[
  {sel:null,cn:'欢迎！这个网站带你一步步学会看懂、发帖、评论小红书。我们花 20 秒看看怎么用。',en:'Welcome! This site takes you step by step to learn to read, post and comment on Xiaohongshu. Let\u0027s take 20 seconds to see how to use it.'},
  {sel:'#home-start',cn:'看完介绍，点这里开始学习。',en:'After reading the introduction, tap here to start learning.'},
  {sel:'#en-tbtn',cn:'看不懂的时候，点「EN」，整页都会显示英文。',en:'When you don\u0027t understand, tap “EN” and the whole page will show English.'},
  {sel:'#tabbar',cn:'底部可以切换「学习」「练习」「我的」。',en:'At the bottom you can switch between “学习” (Learn), “练习” (Practice) and “我的” (Me).'}
 ],
 hub:[
  {sel:'#hb-cont',cn:'点这里，接着上次的地方学。',en:'Tap here to continue from where you stopped last time.'},
  {sel:'#hub-cards',cn:'课程按顺序排好。点一课，看里面的任务。',en:'The lessons are in order. Tap a lesson to see its tasks.'},
  {sel:'#tabbar',cn:'学习、练习、我的：学课程、练单词、看进度。',en:'Learn, Practice, Me: study lessons, practise words, check progress.'},
  {sel:'#en-tbtn',cn:'看不懂的时候，点 EN 显示英文。',en:'When you don\u0027t understand, tap EN to show English.'}
 ],
 's-quiz':[
  {sel:'.qtext',cn:'不认识的字或词，直接点它，就能看到拼音和英文。',en:'For a character or word you don\u0027t know, just tap it to see its pinyin and English.'},
  {sel:'.opts',cn:'先点一个答案，再按下面的「检查」。选项里的词，按住不放就能查意思。',en:'First tap an answer, then press “检查” (Check) below. For a word in an option, press and hold it to see its meaning.'},
  {sel:'.fullen-btn',cn:'实在看不懂，可以打开整句英文。',en:'If you really don\u0027t understand, you can turn on the full English sentences.'}
 ],
 's-l1':[
  {sel:'#video-link-btn',cn:'点这里去小红书看视频。',en:'Tap here to go to Xiaohongshu and watch the video.'},
  {sel:'.login-note',cn:'弹出登录窗口时，点「×」关掉就行，不用登录。',en:'When a login window pops up, tap “×” to close it. You don\u0027t need to log in.'},
  {sel:'#watch-1 .pbtn',cn:'看完一遍回来点这个按钮。接着会有几个引导问题，你可以选择带着问题再看一遍，也可以跳过。',en:'After watching once, come back and tap this button. Then there will be a few guiding questions; you can watch again with the questions, or skip.'}
 ],
 's-staging':[
  {sel:'#match-labels',cn:'先选择一个阶段。标着「可重复」的阶段可以出现不止一次。',en:'First choose a stage. A stage marked “可重复” (can repeat) can appear more than once.'},
  {sel:'#match-segs',cn:'再选择对应的视频片段，把它们配对。选错了可以再点一下取消。',en:'Then choose the matching video clip to pair them. If you chose wrong, tap again to cancel.'},
  {sel:'#stage-check-btn',cn:'全部配好以后，点这里检查。',en:'After pairing everything, tap here to check.'}
 ],
 's-l2':[
  {sel:'#dm-task-banner',cn:'每一轮要找的评论不一样，先读清楚任务。',en:'Each round looks for different comments; read the task clearly first.'},
  {sel:'.speed-ctl',cn:'弹幕太快？拖这个滑块调慢一点。',en:'Danmu too fast? Drag this slider to slow them down.'},
  {sel:'#gloss-btn',cn:'需要的话，可以给弹幕加上英文翻译。',en:'If needed, you can add English translations to the danmu.'},
  {sel:'#dm-btn',cn:'点开始，然后点你要找的弹幕。',en:'Tap start, then tap the danmu you\u0027re looking for.'}
 ],
 's-write':[
  {sel:'#form-feed',cn:'这是视频下的三条真实评论。等会儿在问卷里选一条回复。',en:'These are three real comments under the video. Later, choose one in the form to reply to.'},
  {sel:'#form-link',cn:'点这里打开问卷，写你的评论和回复。',en:'Tap here to open the form and write your comment and reply.'}
 ],
 's-post':[
  {sel:'#fmt-hint',cn:'你要发的是一条视频笔记。下面按阶段写视频的字幕稿。',en:'What you will post is a video note. Below, write the subtitle script of the video by stage.'},
  {sel:'.pf-stage',cn:'按「打招呼 → 动机 → 挑战设定 → 准备 → 挑战过程 → 结果」一段一段写。',en:'Write it section by section following “Greeting → Motivation → Challenge set-up → Preparation → Challenge process → Result”.'},
  {sel:'#post-check-btn',cn:'写好后检查，再复制到班级墙发布。',en:'After writing, check it, then copy it to the class wall to post.'}
 ]
};
var tourState=null;
function toursDone(){try{return JSON.parse(localStorage.getItem('navcsm-tours')||'{}');}catch(e){return {};}}
function markTour(k){var d=toursDone();d[k]=1;try{localStorage.setItem('navcsm-tours',JSON.stringify(d));}catch(e){}}
function maybeTour(id){var k=(id==='s-hub')?'hub':id;var pg=(typeof PG!=='undefined'&&PG[id])||0,dk=k+(pg?'@'+pg:'');if(!TOURS[k]||toursDone()[dk]||toursDone().all)return;setTimeout(function(){if((document.querySelector('.screen.on')||{}).id===id&&((PG[id]||0)===pg)&&!tourState){startTour(k);if(tourState)tourState.dk=dk;}},500);}
function helpTour(){var id=(document.querySelector('.screen.on')||{}).id;var k=(id==='s-hub')?'hub':id;startTour(TOURS[k]?k:'hub');}
function startTour(k){
  var steps=TOURS[k].filter(function(st){if(!st.sel)return true;var el=document.querySelector(st.sel);return el&&el.offsetParent!==null;});
  if(!steps.length)return;
  if(typeof guideHide==='function')guideHide();closeVocab();
  document.body.classList.add('touring');tourState={k:k,steps:steps,i:0};document.getElementById('tour').hidden=false;renderTour();
}
function skipTours(){markTour('all');endTour();}
function endTour(){document.body.classList.remove('touring');if(tourState)markTour(tourState.dk||tourState.k);tourState=null;document.getElementById('tour').hidden=true;}
function tourGo(d){if(!tourState)return;var n=tourState.i+d;if(n>=tourState.steps.length){endTour();return;}tourState.i=Math.max(0,n);renderTour();}
function renderTour(){
  var st=tourState.steps[tourState.i],n=tourState.steps.length;
  var spot=document.getElementById('tour-spot'),card=document.getElementById('tour-card');
  card.innerHTML='<div class="tc-step">'+(tourState.i+1)+' / '+n+'</div><div class="tc-cn">'+esc(st.cn)+'</div><div class="tc-en">'+esc(st.en)+'</div>'
   +'<div class="tc-btns"><button type="button" class="tc-skip" onclick="skipTours()" title="以后不再自动弹出，可在「使用说明」里重看 · Tips won’t pop up again; replay them from “How it works”">跳过全部 Skip all</button>'
   +(tourState.i?'<button type="button" class="tc-prev" onclick="tourGo(-1)">上一步 Back</button>':'')
   +'<button type="button" class="tc-next" onclick="tourGo(1)">'+(tourState.i===n-1?'开始吧 Let’s start':'下一步 Next')+'</button></div>';
  var el=st.sel&&document.querySelector(st.sel);
  if(el){
    var cw=Math.min(320,window.innerWidth-24);card.style.width=cw+'px';
    var ch=card.offsetHeight,pad=6,gap=12,vh=window.innerHeight;
    // Scroll so the target and the card fit together: card below the target if there is room, else above.
    el.scrollIntoView({block:'center',behavior:'instant'});
    var r=el.getBoundingClientRect(),need=r.height+pad*2+gap+ch;
    if(need<=vh-16){
      var spaceBelow=vh-8-(r.bottom+pad+gap),spaceAbove=r.top-pad-gap-8;
      if(spaceBelow<ch&&spaceAbove<ch){window.scrollBy(0,(r.top-pad-8)-0);r=el.getBoundingClientRect();}
    } else {
      // Tall target: show its top part and put the card at the bottom of the screen.
      window.scrollBy(0,r.top-pad-8);r=el.getBoundingClientRect();
    }
    spot.style.display='block';spot.style.left=(r.left-pad)+'px';spot.style.top=(r.top-pad)+'px';spot.style.width=(r.width+pad*2)+'px';spot.style.height=(r.height+pad*2)+'px';
    card.style.left=Math.max(12,Math.min(window.innerWidth-cw-12,r.left+r.width/2-cw/2))+'px';
    var below=r.bottom+pad+gap,above=r.top-pad-gap-ch;
    card.style.top=(below+ch<=vh-8?below:(above>=8?above:Math.max(8,vh-ch-8)))+'px';
  } else {
    spot.style.display='none';var cw2=Math.min(340,window.innerWidth-24);card.style.width=cw2+'px';
    card.style.left=(window.innerWidth-cw2)/2+'px';card.style.top=Math.max(20,(window.innerHeight-card.offsetHeight)/2)+'px';
  }
  var nb=card.querySelector('.tc-next');if(nb)nb.focus();
}
window.addEventListener('resize',function(){if(tourState)renderTour();});

// ── DUOLINGO-STYLE FEEDBACK ───────────────────────────────────
var fbarTimer=null;
function feedbackBar(ok,title,sub,gain,force){
  if(ok&&/答对|太棒|绝了|听对|全部配对正确/.test(title)&&!force){ollie('yay');return;}
  if(!ok&&/差一点|再想想|再听听/.test(title)&&sub){title=sub;sub='';}
  var b=document.getElementById('fbar');if(!b)return;
  b.className='fbar '+(ok?'fb-ok':'fb-no');ollie(ok?'yay':'toy');
  b.innerHTML='<span class="fb-ic" aria-hidden="true">'+(ok?'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"></path></svg>':'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>')+'</span>'
   +'<span class="fb-txt"><b>'+esc(title)+'</b>'+(sub?'<span>'+esc(sub)+'</span>':'')+'</span>'+(gain&&FANS_ON?'<span class="fb-gain">+'+gain+' 粉丝</span>':'');
  b.hidden=false;void b.offsetWidth;b.classList.add('in');document.body.classList.add('fb-on');
  clearTimeout(fbarTimer);fbarTimer=setTimeout(hideFbar,ok?2200:3000);
}
function hideFbar(){var b=document.getElementById('fbar');if(!b)return;b.classList.remove('in');document.body.classList.remove('fb-on');setTimeout(function(){b.hidden=true;},300);}
// Followers counter is switched off for now; set FANS_ON=true to bring it back.
var FANS_ON=false;
function addFans(n,fromEl){
  if(!n||!FANS_ON)return;S.fans=(S.fans||0)+n;save();updateFans();
  var box=document.getElementById('fanbox');if(!box)return;
  box.classList.remove('bump');void box.offsetWidth;box.classList.add('bump');
  if(FX_OK){var r=box.getBoundingClientRect();var f=fxEl('fx-gain',r.left+r.width/2-16,r.bottom+2);f.textContent='+'+n;
    fxRun(f,[{transform:'translateY(16px)',opacity:0},{transform:'translateY(0)',opacity:1,offset:.3},{transform:'translateY(-8px)',opacity:0}],1100);}
}
function burstAt(el,ok){
  if(!FX_OK||!el)return;var r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  var cols=ok?['#436139','#95B989','#D48846','#E8BF9C']:['#B0512C','#E8B7A3'];
  for(var i=0;i<(ok?16:6);i++){var e=fxEl('fx-conf',x,y);e.style.background=cols[i%cols.length];var a=Math.random()*Math.PI*2,d=rnd(40,ok?110:50);
    fxRun(e,[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) rotate('+rnd(-360,360)+'deg)',opacity:0}],rnd(600,900));}
}
function animEl(el,cls){if(!el)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);setTimeout(function(){el.classList.remove(cls);},700);}

// ── PWA: offline cache + "install" button ─────────────────────
var deferredInstall=null;
function isStandalone(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);}
function showInstallBtn(){var b=document.getElementById('install-btn');if(b&&!isStandalone()&&/^https?:/.test(location.protocol))b.hidden=false;}
if('serviceWorker' in navigator&&/^https?:/.test(location.protocol)){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredInstall=e;showInstallBtn();});
window.addEventListener('appinstalled',function(){var b=document.getElementById('install-btn');if(b)b.hidden=true;guideSay('happy','装好了！以后从手机桌面打开就行。','Installed! From now on, open it from your phone\u0027s home screen.',5000);});
if(isIOS())showInstallBtn();
function installApp(){
  if(deferredInstall){deferredInstall.prompt();deferredInstall.userChoice.finally(function(){deferredInstall=null;});return;}
  if(isIOS())guideSay('think','用 Safari 打开这个网页，点下面的「分享」按钮，再点「添加到主屏幕」。','Open this page in Safari, tap the Share button, then “Add to Home Screen”.',9000);
  else guideSay('think','在浏览器菜单里找「安装应用」或「添加到主屏幕」。','In your browser menu, choose “Install app” or “Add to Home screen”.',8000);
}

var SPOKEN=[{"s": "你们留言都说……", "b": "很多观众在评论里说……", "en": "You all said in the comments…", "use": "用观众的话开头，拉近和粉丝的距离。", "ex": "你们留言都说，我中文太好了。", "src": "视频 · 引出话题"}, {"s": "今天我就……，看看……", "b": "今天我决定……，看一下……", "en": "Today I\u0027m going to…, and see whether…", "use": "说出挑战；“就”带着说做就做的决心。", "ex": "今天我就把头发染黑，看看家人能不能认出我。", "src": "视频 · 挑战设定"}, {"s": "……上线", "b": "……来了，开始工作了", "en": "… is online (here and ready)", "use": "借网络说法做转场，轻松好玩。", "ex": "小助手上线！", "src": "视频 · 挑战设定"}, {"s": "挺……的", "b": "很……", "en": "pretty / quite …", "use": "口语里评价，比“很”更口语、语气更软。", "ex": "挺帅的。挺好看的。", "src": "视频 · 改造过程"}, {"s": "办事办全套", "b": "做事情要做完整", "en": "if you do it, do the whole thing", "use": "四字的口语说法，带点幽默。", "ex": "头发都染了，眉毛也画上吧，办事办全套嘛！", "src": "视频 · 改造过程"}, {"s": "看起来像……吗？", "b": "外表和……相似吗？", "en": "Do I look like…?", "use": "请别人判断，引出“像 / 不像”。", "ex": "我看起来像中国人吗？", "src": "视频 · 实地检验"}, {"s": "也太……了吧", "b": "非常……", "en": "so …! / way too …!", "use": "很夸张地说“太……了”，评论区特别常见。", "ex": "中文说得也太溜了吧！", "src": "评论区"}, {"s": "别说，还真……", "b": "确实……（没想到）", "en": "you know what, it really is…", "use": "先有点怀疑，后来承认。", "ex": "别说，还真挺帅的。", "src": "评论区"}, {"s": "……死我了", "b": "让我非常……", "en": "… me to death (so funny / so …)", "use": "夸张地说自己的感受。", "ex": "逗死我了！笑死我了！", "src": "评论区"}];
var spQ=null;
function renderSpoken(){
  var h='<div class="v-note" data-en="Spoken language is often different from the textbook. These sentence patterns all come from the video and the comment section. Tap 🔊 to listen.">口语和课本常常不一样。这些句式都来自视频和评论区，点 🔊 听一听。</div>';
  h+='<div class="sp-quiz" id="sp-quiz">'+spQuizHtml()+'</div>';
  h+=SPOKEN.map(function(p,i){
    return '<div class="sp-card"><div class="sp-top"><button type="button" class="sp-say" aria-label="听 '+esc(p.s)+'" onclick="speak(SPOKEN['+i+'].ex)">🔊</button><div class="sp-s">'+esc(p.s)+'</div><span class="sp-src">'+esc(p.src)+'</span></div>'
      +'<div class="sp-row"><span class="sp-k">课本说法</span>'+esc(p.b)+'</div>'
      +'<div class="sp-row"><span class="sp-k">怎么用</span><span data-en="'+escAttr(p.en)+'">'+esc(p.use)+'</span></div>'
      +'<div class="sp-ex">例 · '+esc(p.ex)+'</div></div>';
  }).join('');
  return h;
}
function spQuizHtml(){
  if(!spQ)return '<div class="sp-q-t">听力小练习 <span class="dim-en">Listening practice</span></div><div class="sp-q-d">听一句话，选出里面用了哪个口语句式。</div><button type="button" class="pbtn sp-start" onclick="spNew()">🔊 开始 Start</button>';
  var h='<div class="sp-q-t">第 '+spQ.n+' 题 · 听到的是哪个句式？ <span class="en-auto">Which pattern did you hear?</span></div><button type="button" class="sbtn sp-replay" onclick="speak(SPOKEN['+spQ.ans+'].ex)">🔊 再听一遍 Listen again</button><div class="sp-opts">';
  h+=spQ.opts.map(function(o){var cls='sp-opt'+(spQ.picked!==null?(o===spQ.ans?' ok':(o===spQ.picked?' no':'')):'');return '<button type="button" class="'+cls+'" onclick="spPick('+o+',this)"'+(spQ.picked!==null?' disabled':'')+'>'+esc(SPOKEN[o].s)+'</button>';}).join('');
  h+='</div>';
  if(spQ.picked!==null)h+='<div class="sp-fb">原句 Original：'+esc(SPOKEN[spQ.ans].ex)+'</div><button type="button" class="pbtn" onclick="spNew()">下一题 Next →</button>';
  return h;
}
function spNew(){
  var n=spQ?spQ.n+1:1,ans=Math.floor(Math.random()*SPOKEN.length),opts=[ans];
  while(opts.length<3){var r=Math.floor(Math.random()*SPOKEN.length);if(opts.indexOf(r)<0)opts.push(r);}
  opts.sort(function(){return Math.random()-.5;});
  spQ={n:n,ans:ans,opts:opts,picked:null};
  document.getElementById('sp-quiz').innerHTML=spQuizHtml();speak(SPOKEN[ans].ex);
}
function spPick(o,btn){
  if(!spQ||spQ.picked!==null)return;spQ.picked=o;var ok=o===spQ.ans;fxJudge(ok);
  document.getElementById('sp-quiz').innerHTML=spQuizHtml();
  if(ok){addFans(5);feedbackBar(true,'听对了！','Correct!',5);}else feedbackBar(false,'再听听看 Listen again','正确答案 Answer：'+SPOKEN[spQ.ans].s);
}
function goSpoken(){vocabTab='spoken';goVocab();}

// ── ENGLISH HINTS (hidden by default) ─────────────────────────
var showEn=false;try{showEn=localStorage.getItem('navcsm-en')==='1';}catch(e){}
var EN_SPLIT_SEL='button,.chip,.inslbl,.pf-label,.watch-n,.dim-title,.sec-title,.ws,label,.pr-ask,.gm-opt-l,.wb-ph,.wb-cap,.wb-plan-h,.pr-new,.pr-done-t,.pr-next,.sec-sub,.pf-hint,.tc-body,.pg-hd,.hb-unit,.units-sub,.pr-sheet small,.wb-nexthint,.dc-more,.fc-exh,.fc-reveal,.fc-tag,.wb-cnt,p,h1,h2,h3,h4,li,.hint,.note';
var EN_SPLIT_SKIP='#vpop,.danmu-wrap,.lk-card,.v-row,.sp-card,.en-auto,.en-txt,.en-tog,.tbar-btn,.vw,.sc-zh,.rd-msg,.f-text,.opt,.pr-opt,.mt4-b,.bd-t,.cd-w,.cd-en,.fc-w,.fc-zh,.fc-mean,.wk-text,.mode-q,textarea,input,.ps-a,.pr-line,.pr-ex,.pr-tf-en,.bd-en,.sc-en,.lk-b,.f-body,.rp-opt';
var EN_TONE=/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/;
var ENSEEN=new WeakMap(),TXSEEN=new WeakMap(),SPSEEN=new WeakMap(),VWSEEN=new WeakMap();   // perf: remember what has already been scanned, so repeat scans skip it
function splitAll(root){var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
  nodes.forEach(function(n){var pe=n.parentNode;var nv0=n.nodeValue;if(TXSEEN.get(n)===nv0)return;TXSEEN.set(n,nv0);if(!pe||!pe.closest||pe.closest(EN_SPLIT_SKIP+',script,style,svg,.en-x,#tour'))return;
    var t=n.nodeValue;if(!/[A-Za-z]{2}/.test(t)||!/[一-鿿]/.test(t))return;
    var m=t.match(/^([\s\S]*[一-鿿）」』！？。：…])[\s·—\-:：/]*([A-Z][^一-鿿]*?)(\s*[→›▸]?\s*)$/);if(!m||EN_TONE.test(m[2])||!/[A-Za-z]{2}/.test(m[2]))return;
    var sp=document.createElement('span');sp.className='en-x';sp.textContent=' '+m[2];var f=document.createDocumentFragment();f.appendChild(document.createTextNode(m[1]));f.appendChild(sp);if(m[3])f.appendChild(document.createTextNode(m[3]));pe.replaceChild(f,n);});}
function enMark(root){root=root||document.body;splitEn(root);splitAll(root);
  root.querySelectorAll('span,i,small,em').forEach(function(el){if(el.classList.contains('en-x')||el.classList.contains('en-auto')||el.children.length)return;var sg=el.textContent+'|'+(el.parentElement?el.parentElement.textContent.length:0);if(SPSEEN.get(el)===sg)return;SPSEEN.set(el,sg);if(el.closest(EN_SPLIT_SKIP))return;
    var t=el.textContent.trim();if(!/[A-Za-z]{2,}/.test(t)||/[一-鿿]/.test(t)||EN_TONE.test(t))return;if(!/^[A-Z(“"]/.test(t)&&!/^\d+-day/.test(t)&&!(/^(I|SMALL|EM)$/.test(el.tagName)&&/^[a-z][a-z ·'\-]{2,}$/.test(t)))return;
    var p=el.parentElement;if(!p||!/[一-鿿]/.test(p.textContent))return;el.classList.add('en-x');});}
var enMarkT=null;function enMarkSoon(){clearTimeout(enMarkT);enMarkT=setTimeout(function(){enMark(document.body);olTipScanSoon();if(typeof enBtnCheck==='function')enBtnCheck();},90);}
function splitEn(root){
  (root||document).querySelectorAll(EN_SPLIT_SEL).forEach(function(el){
    var sg=el.textContent;if(ENSEEN.get(el)===sg)return;
    if(el.closest(EN_SPLIT_SKIP)){ENSEEN.set(el,sg);return;}
    var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
    nodes.forEach(function(n){
      if(!n.parentNode||n.parentNode.closest(EN_SPLIT_SKIP))return;
      var t=n.nodeValue,m=t.match(/^([\s\S]*[一-鿿）」』！？。：…])[\s·—\-:：/]*([A-Z][^一-鿿]*?)(\s*[→›▸]?\s*)$/);
      if(!m)return;m[1]=m[1]+' ';
      var sp=document.createElement('span');sp.className='en-auto';sp.textContent=m[2];
      var frag=document.createDocumentFragment();frag.appendChild(document.createTextNode(m[1]));frag.appendChild(sp);if(m[3])frag.appendChild(document.createTextNode(m[3]));
      n.parentNode.replaceChild(frag,n);
    });
    ENSEEN.set(el,el.textContent);
  });
}
function setShowEn(on){showEn=on;try{localStorage.setItem('navcsm-en',on?'1':'0');}catch(e){}
  document.body.classList.toggle('show-en',on);
  var b=document.getElementById('en-btn');if(b){b.setAttribute('aria-pressed',on?'true':'false');b.setAttribute('aria-checked',on?'true':'false');b.classList.toggle('on',on);}
  var tb=document.getElementById('en-tbtn');if(tb){tb.classList.toggle('on',on);tb.setAttribute('aria-pressed',on?'true':'false');}}

// ── BOTTOM TAB BAR (like most mobile apps) ────────────────────
var TAB_SCREENS=['s-home','s-units','s-hub','s-vocab','s-report'];
function updateTabbar(id){
  document.body.classList.add('tabbar-on');
  var sc=document.getElementById(id);document.body.classList.toggle('task-on',!!(sc&&sc.classList.contains('task-scr')));
  var hid=id==='s-report'?'s-report':(['s-prac','s-vocab','s-paste'].indexOf(id)>=0?'s-prac':'s-hub');renderTaskNav(id);document.querySelectorAll('#tabbar .tab').forEach(function(t){var a=t.getAttribute('data-scr')===hid;t.classList.toggle('on',a);if(a)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current');});
}

// ── LESSON 1 · WORD GAMES (连连看 / 钓鱼 / 黄金矿工) ─────────────
var SITE_WORDS=[['小红书','Xiǎohóngshū','Xiaohongshu (RED)'],['笔记','bǐjì','a post (on Xiaohongshu)'],['发帖','fātiě','to make a post'],['发布','fābù','to publish'],
 ['点赞','diǎnzàn','to like (a post)'],['收藏','shōucáng','to save; to bookmark'],['评论','pínglùn','comment; to comment'],['评论区','pínglùnqū','comment section'],
 ['回复','huífù','to reply'],['留言','liúyán','to leave a comment'],['关注','guānzhù','to follow'],['粉丝','fěnsī','followers; fans'],['博主','bózhǔ','blogger; creator'],
 ['网友','wǎngyǒu','internet users'],['弹幕','dànmù','bullet comments'],['标题','biāotí','title'],['封面','fēngmiàn','cover image'],['话题','huàtí','topic; hashtag'],
 ['标签','biāoqiān','tag'],['分享','fēnxiǎng','to share'],['刷','shuā','to browse (a feed): 刷小红书 = browse Xiaohongshu'],['表情包','biǎoqíngbāo','stickers; meme images'],['挑战','tiǎozhàn','challenge'],['惊艳','jīngyàn','stunning']];
var GAMES=[{k:'match',e:'🀄',n:'连连看',en:'Match pairs',d:'中文和意思配成对，越快越好。',den:'Match each word with its meaning, as fast as you can.',c:'#D28440',bg:'#F7F1ED'},
  {k:'fish',e:'🎣',n:'钓鱼',en:'Go fishing',d:'看提示，点对的那条鱼。',den:'Read the clue and tap the right fish.',c:'#5C949C',bg:'#F8F2EE'},
  {k:'gold',e:'⛏️',n:'黄金矿工',en:'Gold miner',d:'钩子摆到对的金块时，点屏幕放钩！',den:'Tap to drop the hook when it points at the right nugget!',c:'#AD6729',bg:'#F5EDE7'}];
var gmSrc='all',gmClue='en',gm=null;
function gmPool(){var a=[];if(gmSrc==='mine'){vocabSaved().forEach(function(w){var e=getEntry(w);if(e&&e.en)a.push({zh:w,py:e.py||'',en:e.en});});if(a.length>=6)return a;L1_WORDS.forEach(function(w){if(a.length<8)a.push({zh:w[0],py:w[1],en:w[2]});});return a;}if(gmSrc!=='site')L1_WORDS.forEach(function(w){a.push({zh:w[0],py:w[1],en:w[2]});});if(gmSrc!=='video')SITE_WORDS.forEach(function(w){a.push({zh:w[0],py:w[1],en:w[2]});});return a;}
function gmShort(en){return String(en).replace(/\s*\([^)]*\)/g,'').split(';')[0].trim();}
function gmStore(){return S.games||(S.games={});}
function goGames(){setLvBadge(0);gmStop();gmHome();show('s-games');}
function gmSeg(id,cur,list,fn){document.getElementById(id).innerHTML=list.map(function(o){return '<button type="button" role="radio" aria-checked="'+(cur===o[0])+'" class="'+(cur===o[0]?'on':'')+'" onclick="'+fn+'(\''+o[0]+'\')">'+o[1]+'<span>'+o[2]+'</span></button>';}).join('');}
function gmSetSrc(v){gmSrc=v;gmHome();}
function gmSetClue(v){gmClue=v;gmHome();}
function gmHome(){
  document.getElementById('gm-play').hidden=true;document.getElementById('gm-end').hidden=true;document.getElementById('gm-home').hidden=false;
  var srcs=[['video','视频里的词','Video'],['site','小红书常用词','Platform'],['all','全部','All']];if(vocabSaved().length>=4)srcs.push(['mine','我的生词','My words']);else if(gmSrc==='mine')gmSrc='all';
  gmSeg('gm-src',gmSrc,srcs,'gmSetSrc');
  gmSeg('gm-clue',gmClue,[['en','看英文','English'],['listen','听发音','Listen']],'gmSetClue');
  var st=gmStore();
  document.getElementById('gm-list').innerHTML=GAMES.map(function(g){var b=st[g.k];
    var best=b?(g.k==='match'?'最快 Best '+b+' 秒 s':'最高 Best '+b+' 分 pts'):'还没玩过 New';
    return '<button type="button" class="gm-card" style="--c:'+g.c+';--bg:'+g.bg+'" onclick="gmStart(\''+g.k+'\')"><span class="gm-emo">'+g.e+'</span><span class="gm-tx"><b>'+g.n+' <i>'+g.en+'</i></b><em>'+best+'</em></span><span class="gm-play">▶</span></button>';}).join('')
    +'<button type="button" class="sbtn pr-skip" onclick="taskStep(1)">下一步：Lesson 2 理解题 <span>Next: Lesson 2</span> ›</button>';
}
function gmStop(){if(!gm)return;if(gm.raf)cancelAnimationFrame(gm.raf);if(gm.tick)clearInterval(gm.tick);(gm.tos||[]).forEach(clearTimeout);gm.dead=true;gm=null;}
function gmLater(fn,ms){if(!gm)return;var g=gm,t=setTimeout(function(){if(gm===g&&!g.dead)fn();},ms);g.tos.push(t);}
function gmQuit(){gmStop();gmHome();}
function gmStart(k){gmStop();gm={kind:k,score:0,seen:[],tos:[]};
  document.getElementById('gm-home').hidden=true;document.getElementById('gm-end').hidden=true;document.getElementById('gm-play').hidden=false;
  document.getElementById('gm-score').textContent='';
  if(k==='match')matchStart();else if(k==='fish')fishStart();else goldStart();window.scrollTo(0,0);}
function gmSeen(w){if(gm&&gm.seen.indexOf(w)<0)gm.seen.push(w);}
function gmPrompt(w){var p=document.getElementById('gm-prompt');gmSeen(w);
  if(gmClue==='listen'){p.innerHTML='<button type="button" class="gm-say" onclick="speak(gm.tgt.zh)">🔊 <b>再听一遍</b><small>Listen again</small></button>';speak(w.zh);}
  else p.innerHTML='<small>找到 Find</small><b>'+esc(gmShort(w.en))+'</b>';}
function gmFlash(html,ok){var st=document.getElementById('gm-flash');if(!st)return;st.innerHTML=html;st.className='gm-flash on '+(ok?'ok':'no');gmLater(function(){st.className='gm-flash';},1300);}
function gmEnd(o){var st=gmStore(),k=gm.kind,old=st[k],nb=old==null||(k==='match'?o.val<old:o.val>old);if(nb)st[k]=o.val;
  logEv('game',k+' '+o.val);var xp=o.xp||0,d=prToday();d.xp+=xp;S.xp=(S.xp||0)+xp;prBumpStreak();S.gamesDone=true;save();renderHub();
  var seen=gm.seen.slice();gmStop();
  document.getElementById('gm-play').hidden=true;var e=document.getElementById('gm-end');e.hidden=false;
  e.innerHTML='<div class="gm-done"><div class="gm-big">'+o.emo+'</div><div class="gm-dt">'+o.t+' <span>'+o.ten+'</span></div>'+(nb&&old!=null?'<div class="gm-nb">🏆 新纪录！ New best!</div>':'')
    +todayHtml()+'<div class="pr-stats">'+o.stats.map(function(x){return '<div class="pr-tile"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';}).join('')+'<div class="pr-tile"><b>+'+xp+'</b><span>⭐ 星星</span></div></div>'
    +(seen.length?'<div class="gm-words"><div class="gm-wh">这一局的词 <span>Words in this game</span></div>'+seen.map(function(w){return '<button type="button" class="gm-w" onclick="speak(\''+w.zh+'\')"><b>'+esc(w.zh)+'</b><i>'+esc(w.py)+'</i><small>'+esc(w.en)+'</small><span>🔊</span></button>';}).join('')+'</div>':'')
    +'<button type="button" class="pbtn" onclick="gmStart(\''+k+'\')">再玩一次 Play again →</button>'
    +'<button type="button" class="sbtn" style="width:100%;margin-top:8px" onclick="gmHome()">换个游戏 Other games</button></div>';
  fxJudge(true);window.scrollTo(0,0);}

// 连连看 Match pairs
function matchStart(){var pool=shuffle(gmPool()).slice(0,6),tiles=[];gm.pairs=pool;gm.left=pool.length;gm.miss=0;gm.t0=Date.now();gm.sel=null;
  pool.forEach(function(w,i){gmSeen(w);tiles.push({i:i,t:'zh',s:w.zh});tiles.push({i:i,t:'en',s:gmClue==='listen'?'🔊':gmShort(w.en)});});
  shuffle(tiles);
  document.getElementById('gm-prompt').innerHTML='<small>配对 Match</small><b>'+(gmClue==='listen'?'中文 ↔ 发音':'中文 ↔ English')+'</b>';
  document.getElementById('gm-stage').innerHTML='<div class="mt-grid">'+tiles.map(function(x){return '<button type="button" class="mt-tile '+x.t+(gmClue==='listen'&&x.t==='en'?' snd':'')+'" data-i="'+x.i+'" data-t="'+x.t+'" onclick="mtTap(this)">'+esc(x.s)+'</button>';}).join('')+'</div>';
  var sc=document.getElementById('gm-score');sc.textContent='⏱ 0';gm.tick=setInterval(function(){if(gm)sc.textContent='⏱ '+Math.round((Date.now()-gm.t0)/1000);},500);}
function mtTap(b){if(!gm||b.classList.contains('gone'))return;var w=gm.pairs[+b.dataset.i];
  if(gmClue==='listen'?b.dataset.t==='en':b.dataset.t==='zh')speak(w.zh);
  if(!gm.sel){gm.sel=b;b.classList.add('sel');return;}
  if(gm.sel===b){b.classList.remove('sel');gm.sel=null;return;}
  var a=gm.sel;gm.sel=null;a.classList.remove('sel');
  if(a.dataset.i===b.dataset.i&&a.dataset.t!==b.dataset.t){a.classList.add('gone');b.classList.add('gone');playJudge(true);gm.left--;
    if(!gm.left)gmLater(function(){var secs=Math.round((Date.now()-gm.t0)/1000),stars=gm.miss<=1&&secs<=45?3:gm.miss<=4?2:1;
      gmEnd({emo:['','⭐','⭐⭐','⭐⭐⭐'][stars],t:'全部配对！',ten:'All matched!',val:secs,xp:stars*10,stats:[[secs+'s','⏱ 用时<i>Time</i>'],[gm.miss,'❌ 错误<i>Mistakes</i>']]});},450);}
  else{gm.miss++;playJudge(false);[a,b].forEach(function(x){x.classList.add('shk');setTimeout(function(){x.classList.remove('shk');},420);});}}

// 钓鱼 Go fishing
var FISH_C=['#D2833D','#DE8460','#50843E','#BC96A0'];
function fishStart(){gm.round=0;gm.total=8;gm.lives=3;gm.ok=0;gm.words=shuffle(gmPool());fishNext();}
function fishHud(){document.getElementById('gm-score').innerHTML='<span class="gm-hearts">'+'❤️'.repeat(Math.max(0,gm.lives))+'<i>'+'🤍'.repeat(3-Math.max(0,gm.lives))+'</i></span>';}
function fishNext(){if(!gm)return;if(gm.round>=gm.total||gm.lives<=0)return fishDone();
  var tgt=gm.words[gm.round%gm.words.length];gm.tgt=tgt;gm.round++;gm.lock=false;
  var ds=shuffle(gmPool().filter(function(w){return w.zh!==tgt.zh;})).slice(0,3),fish=shuffle([tgt].concat(ds));
  var h='<div class="pond" id="pond"><div class="pond-wave"></div><div class="gm-flash" id="gm-flash"></div><div class="pond-n">'+gm.round+' / '+gm.total+'</div>';
  fish.forEach(function(w,k){var dir=k%2?'l':'r',dur=(8+Math.random()*4).toFixed(1),del=(-Math.random()*dur).toFixed(1);
    h+='<button type="button" class="fish '+dir+'" style="top:'+(16+k*20)+'%;animation-duration:'+dur+'s;animation-delay:'+del+'s;--fc:'+FISH_C[k]+'" data-zh="'+escAttr(w.zh)+'" onclick="fishTap(this)"><span class="fish-b">'+esc(w.zh)+'</span></button>';});
  document.getElementById('gm-stage').innerHTML=h+'<div class="sand"></div></div>';fishHud();gmPrompt(tgt);}
function fishTap(b){if(!gm||gm.lock||b.classList.contains('flee'))return;var zh=b.getAttribute('data-zh'),pond=document.getElementById('pond');
  var pr=pond.getBoundingClientRect(),br=b.getBoundingClientRect();
  if(zh===gm.tgt.zh){gm.lock=true;gm.ok++;gm.score+=10;playJudge(true);speak(zh);
    b.style.left=(br.left-pr.left)+'px';b.style.animation='none';b.classList.add('caught');
    var ln=document.createElement('div');ln.className='fline';ln.style.left=(br.left-pr.left+br.width/2)+'px';ln.style.height=(br.top-pr.top+10)+'px';pond.appendChild(ln);
    requestAnimationFrame(function(){b.style.top='-90px';ln.style.height='0px';});
    gmFlash('🎣 '+esc(gm.tgt.zh)+' <i>'+esc(gm.tgt.py)+'</i> = '+esc(gmShort(gm.tgt.en)),true);gmLater(fishNext,1300);}
  else{var w=gmPool().filter(function(x){return x.zh===zh;})[0];gm.lives--;fishHud();playJudge(false);b.classList.add('flee');
    if(w){gmSeen(w);gmFlash('「'+esc(w.zh)+'」= '+esc(gmShort(w.en)),false);}
    if(gm.lives<=0){gm.lock=true;gmLater(fishDone,1200);}}}
function fishDone(){if(!gm)return;gmEnd({emo:gm.lives>0?'🐟🎉':'🎣',t:gm.lives>0?'钓完啦！':'鱼跑了……',ten:gm.lives>0?'Great catch!':'The fish got away…',val:gm.score,xp:gm.ok*3,
  stats:[[gm.ok+'/'+gm.total,'🐟 钓到<i>Caught</i>'],[gm.score,'💰 分数<i>Points</i>']]});}

// 黄金矿工 Gold miner
function goldStart(){gm.time=60;gm.ok=0;gm.words=shuffle(gmPool());gm.wi=0;gm.state='swing';gm.t=0;gm.ang=0;gm.len=34;gm.hook=null;
  document.getElementById('gm-stage').innerHTML='<div class="mine" id="mine" onclick="goldDrop()"><div class="mine-sky"><span class="miner">🧑‍🔧</span></div><div class="gm-flash" id="gm-flash"></div>'
    +'<div class="claw-line" id="claw-line"></div><div class="claw" id="claw"></div><div id="nuggets"></div></div><button type="button" class="pbtn gold-btn" onclick="goldDrop()">⬇ 放钩 <span>Drop the hook</span></button>';
  goldNext();goldHud();
  gm.tick=setInterval(function(){if(!gm)return;gm.time--;goldHud();if(gm.time<=0)goldDone();},1000);
  gm.raf=requestAnimationFrame(goldLoop);}
function goldHud(){document.getElementById('gm-score').innerHTML='⏱ '+Math.max(0,gm.time)+' · 💰 '+gm.score;}
function goldNext(){var tgt=gm.words[gm.wi++%gm.words.length];gm.tgt=tgt;
  var ds=shuffle(gmPool().filter(function(w){return w.zh!==tgt.zh;})).slice(0,4),all=shuffle([tgt].concat(ds));
  var m=document.getElementById('mine'),W=m.clientWidth,H=m.clientHeight,ns=[];
  var cx=W/2,cy=48,n=all.length,span=110,step=span/n;
  all.forEach(function(w,i){var r=22+Math.min(4,w.zh.length)*6,ang=(-span/2+step*(i+.5)+(Math.random()-.5)*step*.25)*Math.PI/180;
    var maxD=Math.min((H-r-10-cy)/Math.cos(ang),(Math.abs(Math.sin(ang))>.01?(W/2-r-6)/Math.abs(Math.sin(ang)):1e9)),minD=Math.max(150,r/Math.sin(step*.5*Math.PI/180)+6);
    var d=Math.min(maxD,minD+Math.random()*Math.max(0,maxD-minD));
    ns.push({w:w,x:cx+d*Math.sin(ang),y:cy+d*Math.cos(ang),r:r,ok:w.zh===tgt.zh});});
  gm.ns=ns;document.getElementById('nuggets').innerHTML=ns.map(function(n,i){return '<div class="nug" id="nug'+i+'" style="left:'+(n.x-n.r)+'px;top:'+(n.y-n.r)+'px;width:'+2*n.r+'px;height:'+2*n.r+'px"><span>'+esc(n.w.zh)+'</span></div>';}).join('');
  gmPrompt(tgt);}
function goldTip(){var m=document.getElementById('mine');return {x:m.clientWidth/2+gm.len*Math.sin(gm.ang*Math.PI/180),y:48+gm.len*Math.cos(gm.ang*Math.PI/180),W:m.clientWidth,H:m.clientHeight};}
function goldLoop(){if(!gm||gm.kind!=='gold'||gm.dead)return;var tip;
  if(gm.state==='swing'){gm.t+=0.026;gm.ang=Math.sin(gm.t)*62;}
  else if(gm.state==='drop'){gm.len+=7;tip=goldTip();
    for(var i=0;i<gm.ns.length;i++){var n=gm.ns[i];if(!n.gone&&Math.hypot(n.x-tip.x,n.y-tip.y)<n.r+6){gm.hook=n;n.el=document.getElementById('nug'+i);n.gone=true;if(!n.ok)n.el.classList.add('rock');gm.state='pull';break;}}
    if(tip.x<0||tip.x>tip.W||tip.y>tip.H-6)gm.state='pull';}
  else if(gm.state==='pull'){gm.len-=gm.hook?(gm.hook.ok?6:2.6):10;
    if(gm.len<=34){gm.len=34;goldLanded();}}
  tip=goldTip();
  var ln=document.getElementById('claw-line'),cl=document.getElementById('claw');
  if(ln){ln.style.height=gm.len+'px';ln.style.transform='rotate('+(-gm.ang)+'deg)';cl.style.left=tip.x+'px';cl.style.top=tip.y+'px';cl.style.transform='translate(-50%,-30%) rotate('+(-gm.ang)+'deg)';}
  if(gm.hook&&gm.hook.el){var n2=gm.hook;n2.el.style.left=(tip.x-n2.r)+'px';n2.el.style.top=(tip.y+4)+'px';}
  gm.raf=requestAnimationFrame(goldLoop);}
function goldDrop(){if(gm&&gm.kind==='gold'&&gm.state==='swing')gm.state='drop';}
function goldLanded(){var n=gm.hook;gm.hook=null;gm.state='swing';if(!n)return;if(n.el)n.el.remove();
  if(n.ok){gm.ok++;gm.score+=10+Math.max(0,4-n.w.zh.length)*5;playJudge(true);speak(n.w.zh);gmFlash('💰 '+esc(n.w.zh)+' <i>'+esc(n.w.py)+'</i> = '+esc(gmShort(n.w.en)),true);goldHud();gmLater(goldNext,300);}
  else{gmSeen(n.w);gm.time=Math.max(0,gm.time-3);playJudge(false);gmFlash('🪨 「'+esc(n.w.zh)+'」= '+esc(gmShort(n.w.en))+' · −3s',false);goldHud();}}
function goldDone(){if(!gm||gm.ended)return;gm.ended=true;gmEnd({emo:gm.ok>=6?'💰💰💰':gm.ok>=3?'💰💰':'💰',t:'时间到！',ten:"Time's up!",val:gm.score,xp:gm.ok*3,
  stats:[[gm.ok,'🪙 金块<i>Nuggets</i>'],[gm.score,'💰 分数<i>Points</i>']]});}



// ══ 练习 tab ══
function goPrac(){renderPrac();show('s-prac');}
function renderPrac(){
  document.getElementById('prac-wb').innerHTML=wbHtml(true);
  var nm=prMistakes().length,mw=vocabSaved().length;
  document.getElementById('prac-tools').innerHTML=
     '<button type="button" class="mk-tool" onclick="goGames()"><span class="ic" style="background:#F6EFEA;color:#8C5A66">'+ico('tiles',20)+'</span><b>词汇游戏</b><small>Games</small></button>'
    +'<button type="button" class="mk-tool" onclick="goPaste()"><span class="ic" style="background:#E8F0F1;color:#3F666C">'+ico('search',20)+'</span><b>查词</b><small>Look up</small></button>'
    +'<button type="button" class="mk-tool'+(nm?'':' off')+'" onclick="'+(nm?'prDeck=\'m\';S.book=\'m\';save();wbStart()':'olEmpty(\'没有错题！奥莉都无聊得睡着了 Zzz\',\'No mistakes yet — Ollie got so bored she fell asleep.\')')+'"><span class="ic" style="background:#F6EFEA;color:#CA5C31">'+ico('cards',20)+'</span><b>错题本'+(nm?' · '+nm:'')+'</b><small>Mistakes</small></button>';
  document.getElementById('prac-list').innerHTML=
     '<button type="button" onclick="browseCards()">'+ico('book',20)+'<span>单词列表 <i>Word list</i></span><em>›</em></button>'
    +'<button type="button" onclick="goVocab()">'+ico('pen',20)+'<span>我的生词 <i>My words</i></span><em>'+mw+' ›</em></button>'
    +'<button type="button" onclick="wbStats()">'+ico('steps',20)+'<span>进度统计 <i>Progress</i></span><em>›</em></button>'
    +'<button type="button" onclick="wbSettings()">'+ico('tiles',20)+'<span>学习设置 <i>Settings</i></span><em>'+(prStyle()==='card'?'卡片 Cards':'测验 Quiz')+' ›</em></button>';
  scheduleWrap();}

// ══ RETENTION: weekly post, real challenges, class wall, words I saw, badges, progress, reminders ══
// Teacher-editable content lives in content.json (same folder). These are the defaults if it can't be loaded.
var WEEKLY=[
 {id:'w1',start:'2026-11-02',kind:'热评',kind_en:'Hot comment',src:'铁蛋「我的新形象有没有很惊艳」评论区',src_en:'From the comments on Tyler\'s video',link:'',
  who:'网友',text:'为啥染了黑头发显得更年轻了呢[表情]',en:'Why does dyeing his hair black make him look younger? [emoji]',likes:1491,
  words:[['为啥','wèishá','why (informal)'],['染','rǎn','to dye'],['黑头发','hēi tóufa','black hair'],['显得','xiǎnde','to look; to seem'],['年轻','niánqīng','young']],
  q:{zh:'这位网友觉得铁蛋染了黑头发以后怎么样？',en:'What does this user think of Tyler after he dyed his hair black?',opts:[['看起来更年轻了','He looks younger'],['看起来更老了','He looks older'],['看起来像中国人了','He looks Chinese now']],ans:0},
  task:{zh:'学这位网友，用「为啥……呢」给铁蛋写一条评论，问一个你好奇的问题。',en:'Like this user, write a comment to Tyler with 「为啥……呢」, asking something you are curious about.',hint:'为啥你的孩子一眼就认出你了呢？'}},
 {id:'w2',start:'2026-11-09',kind:'热评',kind_en:'Hot comment',src:'铁蛋「我的新形象有没有很惊艳」评论区',src_en:'From the comments on Tyler\'s video',link:'',
  who:'网友',text:'铁蛋还是黑头发显得你高级，有点像费翔[表情]',en:'Tiedan, black hair still makes you look classy; you look a bit like Fei Xiang [emoji]',likes:834,
  words:[['还是','háishi','… is better after all'],['高级','gāojí','classy; high-end'],['有点像','yǒudiǎn xiàng','looks a bit like'],['显得','xiǎnde','to look; to seem'],['费翔','Fèi Xiáng','Fei Xiang (a singer)']],
  q:{zh:'这位网友觉得铁蛋像谁？',en:'Who does this user think Tyler looks like?',opts:[['费翔','Fei Xiang'],['马斯克','Musk'],['巴斯光年','Buzz Lightyear']],ans:0},
  task:{zh:'用「有点像……」写一条评论：你觉得染发以后的铁蛋像谁？',en:'Write a comment with 「有点像……」: who do you think Tyler looks like with dyed hair?',hint:'铁蛋染了头发以后有点像……'}}
];
var CHALLENGES=[
 {id:'c1',start:'2026-11-02',e:'👀',zh:'在小红书上关注一位中国博主，看完他最新的一条笔记。',en:'Follow a Chinese creator on Xiaohongshu and read their latest note.'},
 {id:'c2',start:'2026-11-09',e:'❤️',zh:'给一条你喜欢的笔记点赞、收藏，再留一条中文评论。',en:'Like and save a note you enjoy, then leave a comment in Chinese.'},
 {id:'c3',start:'2026-11-16',e:'🔍',zh:'在小红书搜「挑战」，找一条挑战类视频，说说它有哪几个阶段。',en:'Search 「挑战」 on Xiaohongshu, find a challenge video and name its stages.'},
 {id:'c4',start:'2026-11-23',e:'💬',zh:'在一条真实的笔记下面，用「挺……的」或「更……了」写一条评论。',en:'Under a real note, write a comment using 「挺……的」 or 「更……了」.'}
];
var CONFIG={submitUrl:'',classBest:null},EXTRA_AUD={},EXTRA_PACK=null;
function loadContent(){if(location.protocol==='file:')return;
  fetch('content.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){
    if(j.weekly&&j.weekly.length)WEEKLY=j.weekly;if(j.videos)VIDEOS=j.videos;syncVideos();if(j.challenges&&j.challenges.length)CHALLENGES=j.challenges;
    if(j.padlet)PADLET_URL=j.padlet;if(j.audio)EXTRA_AUD=j.audio;if(j.audioPack&&j.audioPack.file)EXTRA_PACK=j.audioPack;if(j.submitUrl!=null)CONFIG.submitUrl=j.submitUrl;if(j.classBest!==undefined)CONFIG.classBest=j.classBest;
    var cur=(document.querySelector('.screen.on')||{}).id;if(cur==='s-hub')renderHub();if(cur==='s-video-hub')renderChallengeVideoHub();if(cur==='s-prac')renderPrac();if(cur==='s-cards'&&!prRound&&!document.getElementById('pr-home').hidden)prHome();appBadge();
  }).catch(function(){});}
function ymd(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function started(x){return x.start&&x.start<=ymd(new Date());}
function weeklyNow(){return WEEKLY.filter(started).sort(function(a,b){return a.start<b.start?1:-1;});}
function challNow(){return CHALLENGES.filter(started).sort(function(a,b){return a.start<b.start?1:-1;});}
function wkState(id){S.wk=S.wk||{};return S.wk[id]||(S.wk[id]={});}
function wkDoneCount(){var n=0;for(var k in (S.wk||{}))if(S.wk[k].done)n++;return n;}
function chDoneCount(){var n=0;for(var k in (S.ch||{}))if(S.ch[k].done)n++;return n;}
function logEv(ev,d){S.log=S.log||[];S.log.push([Math.round(Date.now()/1000),ev,d==null?'':String(d)]);if(S.log.length>600)S.log.splice(0,S.log.length-600);}
function appBadge(){try{var w=weeklyNow()[0];var n=(w&&!wkState(w.id).done?1:0);if(navigator.setAppBadge){if(n)navigator.setAppBadge(n);else navigator.clearAppBadge();}}catch(e){}}

// hub: this week
function daysAgo(ts){return ts?Math.floor((Date.now()-ts)/864e5):null;}
function twHtml(){var w=weeklyNow()[0];if(!w||wkState(w.id).done)return '';
  return '<div class="hb-wk-wrap"><button type="button" class="hb-wk" onclick="goWeekly(\''+w.id+'\')"><span class="hb-wki">'+ico('mail',20)+'</span><span class="hb-wkt"><b>每周一帖 <i>Weekly post</i></b><small>'+esc(w.text.replace(/\[[^\]]*\]/g,''))+'</small></span><span class="tw-new">NEW</span></button>'+olPeekButtonHtml()+'</div>';}
function openWall(){S.wallSeen=Date.now();logEv('wall');save();try{window.open(PADLET_URL,'_blank','noopener');}catch(e){}renderHub();}

// weekly post
var wkCur=null;
function goWeekly(id){var L=weeklyNow();if(!L.length){toast('这周的帖子还没上线。','This week\u0027s post isn\u0027t online yet.');return;}
  wkCur=L.filter(function(x){return x.id===id;})[0]||L[0];logEv('weekly',wkCur.id);renderWeekly();show('s-weekly');}
function wkWordOn(zh){return vocabSaved().indexOf(zh)>=0;}
function renderWeekly(){var w=wkCur,st=wkState(w.id),L=weeklyNow(),idx=L.indexOf(w);
  var h='<div class="chip">每周一帖 Weekly post · '+esc(w.start.slice(5).replace('-','/'))+'</div>';
  if(L.length>1)h+='<div class="wk-weeks">'+L.map(function(x,i){return '<button type="button" class="'+(x===w?'on':'')+'" onclick="wkCur=WEEKLY.filter(function(y){return y.id===\''+x.id+'\';})[0];renderWeekly();window.scrollTo(0,0)">'+(i===0?'本周 This week':x.start.slice(5).replace('-','/'))+(wkState(x.id).done?' ✓':'')+'</button>';}).join('')+'</div>';
  h+='<div class="wk-post"><div class="wk-src">'+esc(w.kind)+' <span>'+esc(w.kind_en||'')+'</span> · '+esc(w.src)+'</div>'
    +'<div class="wk-who"><span class="wk-av">'+esc((w.who||'网').charAt(0))+'</span>'+esc(w.who||'网友')+'</div>'
    +'<div class="wk-text" data-en="'+escAttr(w.en)+'">'+esc(w.text)+'</div>'
    +'<div class="wk-meta"><button type="button" class="sc-btn" onclick="speak(wkCur.text.replace(/\\[[^\\]]*\\]/g,\'\'))">🔊</button>'+(w.likes?'<span>♥ '+fmtN(w.likes)+'</span>':'')+'</div></div>';
  // 1 words
  h+='<div class="wk-step"><div class="wk-sh"><span>1</span>五个词 <i>5 words</i></div><div class="wk-words">'
    +w.words.map(function(x,i){var on=wkWordOn(x[0]);return '<div class="wk-w"><button type="button" class="wk-say" onclick="speak(\''+x[0]+'\')">🔊</button><div class="wk-wt"><b>'+esc(x[0])+'</b><i>'+esc(x[1])+'</i><small>'+esc(x[2])+'</small></div><button type="button" class="wk-add'+(on?' on':'')+'" onclick="wkAdd('+i+')">'+(on?'★ 已加入':'☆ 加入')+'</button></div>';}).join('')
    +'</div><button type="button" class="sbtn" onclick="wkAdd(-1)">'+(wkAllOn()?'全部移出生词本 <span style="font-weight:500;color:var(--ink3)">Remove all</span>':'全部加入生词本 <span style="font-weight:500;color:var(--ink3)">Add all to my words</span>')+'</button></div>';
  // 2 question
  var q=w.q,pk=st.q;h+='<div class="wk-step"><div class="wk-sh"><span>2</span>读懂了吗？ <i>Did you get it?</i></div><div class="rd-q" data-en="'+escAttr(q.en)+'">'+esc(q.zh)+'</div><div class="rd-opts">'
    +q.opts.map(function(o,i){return '<button type="button" class="rd-opt'+(pk!=null?(i===q.ans?' ok':(i===pk?' no':' dim')):'')+'"'+(pk!=null?' disabled':'')+' onclick="wkPick('+i+')">'+esc(o[0])+(pk!=null?'<small class="wk-oe">'+esc(o[1])+'</small>':'')+'</button>';}).join('')+'</div>'
    +(pk!=null?'<div class="rd-fb '+(pk===q.ans?'ok':'no')+'">'+(pk===q.ans?'🎉 答对了！ <span>Correct!</span>':'💡 答案 <span>Answer</span>：'+esc(q.opts[q.ans][0]))+'</div>':'')+'</div>';
  // 3 comment
  h+='<div class="wk-step"><div class="wk-sh"><span>3</span>轮到你评论 <i>Your turn to comment</i></div><div class="wk-task" data-en="'+escAttr(w.task.en)+'">'+esc(w.task.zh)+'</div>'
    +(w.task.hint?'<div class="wk-hint">例子 e.g.：'+esc(w.task.hint)+'</div>':'')
    +'<textarea class="ps-in" id="wk-c" rows="3" placeholder="写你的评论 Write your comment" oninput="wkState(wkCur.id).c=this.value;save()">'+esc(st.c||'')+'</textarea>';
  if(st.done)h+='<div class="wk-done">🎉 这周的帖子完成了！ <span>Done for this week!</span></div><div class="wk-links"><button type="button" class="sbtn" onclick="wkCopy(this)">📋 复制我的评论 Copy</button>'
    +'<a class="sbtn" href="'+escAttr(w.link||VIDEO_URL)+'" target="_blank" rel="noopener">去原帖评论 Comment on the post ↗</a>'+(PADLET_URL?'<a class="sbtn" href="'+escAttr(PADLET_URL)+'" target="_blank" rel="noopener">或发到班级墙 Or post on the class wall ↗</a>':'')+'</div>';
  else h+='<button type="button" class="pbtn" onclick="wkFinish()">完成 <span>Done</span> ✓</button>';
  h+='</div>';
  var b=document.getElementById('wk-body');b.innerHTML=h;addEnToggles(b);scheduleWrap();}
function wkAllOn(){return wkCur.words.every(function(x){return wkWordOn(x[0]);});}
function wkAdd(i){var w=wkCur,V=vocabSaved();
  if(i>=0){var x=w.words[i],k=V.indexOf(x[0]);if(k>=0)V.splice(k,1);else addMyWord(x[0],x[1],x[2],w.text);}
  else if(wkAllOn())w.words.forEach(function(x){var k=V.indexOf(x[0]);if(k>=0)V.splice(k,1);});
  else w.words.forEach(function(x){if(!wkWordOn(x[0]))addMyWord(x[0],x[1],x[2],w.text);});
  save();renderWeekly();}
function wkPick(i){var st=wkState(wkCur.id);if(st.q!=null)return;st.q=i;if(i===wkCur.q.ans){fxJudge(true);var d=prToday();d.xp+=5;S.xp=(S.xp||0)+5;}else fxJudge(false);prBumpStreak();save();renderWeekly();}
function wkFinish(){var st=wkState(wkCur.id),c=(document.getElementById('wk-c').value||'').trim();
  if(c.replace(/\s/g,'').length<4){toast('先写一条评论吧（至少 4 个字）','Write a comment first (at least 4 characters)');return;}
  st.c=c;st.done=true;var d=prToday();d.xp+=15;S.xp=(S.xp||0)+15;prBumpStreak();logEv('weekly-done',wkCur.id);save();fxJudge(true);renderWeekly();appBadge();renderHub();}
function wkCopy(b){var t=wkState(wkCur.id).c||'';try{navigator.clipboard.writeText(t).then(function(){b.textContent='已复制 Copied ✓';});}catch(e){}}

// real challenges
function goChall(){logEv('challenges');renderChall();show('s-chall');}
function renderChall(){S.ch=S.ch||{};var L=challNow();
  var h=L.length?L.map(function(c,i){var st=S.ch[c.id]||{};return '<div class="ch-card'+(st.done?' done':'')+'"><div class="ch-top"><span class="ch-e">'+c.e+'</span><span class="ch-w">'+(i===0?'本周 This week':esc(c.start.slice(5).replace('-','/')))+'</span>'+(st.done?'<span class="ch-ok">✓ 做到了 Done</span>':'')+'</div>'
    +'<div class="ch-zh" data-en="'+escAttr(c.en)+'">'+esc(c.zh)+'</div>'
    +'<textarea class="ps-in" rows="2" placeholder="简单写写你做了什么（可以不写） What did you do? (optional)" oninput="S.ch[\''+c.id+'\']=S.ch[\''+c.id+'\']||{};S.ch[\''+c.id+'\'].note=this.value;save()">'+esc(st.note||'')+'</textarea>'
    +'<div class="ch-acts"><button type="button" class="'+(st.done?'sbtn':'pbtn')+'" onclick="chDone(\''+c.id+'\')">'+(st.done?'撤销 Undo':'我做到了 I did it ✓')+'</button>'
    +(CONFIG.submitUrl?'<a class="sbtn" href="'+escAttr(CONFIG.submitUrl)+'" target="_blank" rel="noopener">交截图 Submit a screenshot ↗</a>':'')+'</div></div>';}).join('')
    :'<div class="f-empty">挑战还没开始，下周见！ No challenge yet — see you next week!</div>';
  if(!CONFIG.submitUrl&&L.length)h+='<div class="ch-note" data-en="When you finish, remember to take a screenshot and show the teacher in class.">做完记得截图，上课的时候给老师看。</div>';
  var el=document.getElementById('ch-list');el.innerHTML=h;addEnToggles(el);scheduleWrap();}
function chDone(id){S.ch=S.ch||{};var st=S.ch[id]=S.ch[id]||{};st.done=!st.done;if(st.done){st.t=Date.now();var d=prToday();d.xp+=20;S.xp=(S.xp||0)+20;prBumpStreak();fxJudge(true);logEv('challenge-done',id);}save();renderChall();}

// words I saw: paste → split into words → add to my practice
var BIGDICT=null,bigLoading=null;
function loadBigDict(){if(BIGDICT)return Promise.resolve(BIGDICT);if(bigLoading)return bigLoading;
  bigLoading=fetch('dict-v1.txt').then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(t){var m=new Map();t.split('\n').forEach(function(l){var a=l.split('\t');if(a.length>=4)m.set(a[0],[a[1],a[2],+a[3]]);});BIGDICT=m;return m;}).catch(function(){bigLoading=null;return null;});
  return bigLoading;}
function psLook(w){var e=getEntry(w);if(e&&e.en)return {py:e.py,en:e.en,f:BIGDICT&&BIGDICT.get(w)?BIGDICT.get(w)[2]:800};var b=BIGDICT&&BIGDICT.get(w);return b?{py:b[0],en:b[1],f:b[2]}:null;}
function isHan(c){return /[㐀-鿿]/.test(c);}
function psSeg(t){var out=[],i=0;
  while(i<t.length){if(!isHan(t[i])){var j=i;while(j<t.length&&!isHan(t[j]))j++;out.push({t:t.slice(i,j),han:false});i=j;continue;}
    var j2=i;while(j2<t.length&&isHan(t[j2]))j2++;var run=t.slice(i,j2),n=run.length,best=[0],prev=[0];
    for(var k=1;k<=n;k++){best[k]=-1e9;for(var L=1;L<=Math.min(6,k);L++){var w=run.slice(k-L,k),e=psLook(w),sc=e?Math.log(Math.max(e.f,1))-18:(L===1?-30:null);if(sc==null)continue;if(best[k-L]+sc>best[k]){best[k]=best[k-L]+sc;prev[k]=k-L;}}}
    var seg=[],k2=n;while(k2>0){seg.unshift(run.slice(prev[k2],k2));k2=prev[k2];}
    seg.forEach(function(w){out.push({t:w,han:true,e:psLook(w)});});i=j2;}
  return out;}
var LK_LIST=null,lkT=null;
function goPaste(){logEv('lookup-open');show('s-paste');renderPsMine();loadBigDict().then(lkBuild);setTimeout(function(){var i=document.getElementById('ps-in');if(i&&!i.value)try{i.focus();}catch(e){}},300);}
function lkTone(p){return String(p||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'');}
function lkBuild(){if(LK_LIST||!BIGDICT)return;var a=[];BIGDICT.forEach(function(v,k){a.push([k,v[0],v[1],v[2],lkTone(v[0])]);});
  Object.keys(DICT).forEach(function(k){if(!BIGDICT.has(k)){var e=getEntry(k);if(e)a.push([k,e.py,e.en,500,lkTone(e.py)]);}});
  a.sort(function(x,y){return y[3]-x[3];});LK_LIST=a;}
function lkInput(){clearTimeout(lkT);lkT=setTimeout(lkRun,200);}
function lkClear(){var i=document.getElementById('ps-in');i.value='';lkRun();try{i.focus();}catch(e){}}
function lkRow(w,py,en,big){var on=vocabSaved().indexOf(w)>=0;
  return '<div class="lk-row'+(big?' big':'')+'"><button type="button" class="lk-say" onclick="speak(\''+w+'\')">'+esc(w)+'</button><div class="lk-b"><i>'+esc(py)+'</i><small>'+esc(en)+'</small></div>'
    +'<button type="button" class="v-star'+(on?' on':'')+'" data-w="'+escAttr(w)+'" data-py="'+escAttr(py)+'" data-m="'+escAttr(en)+'" aria-label="生词本 My words" onclick="lkStar(this)">'+(on?'★':'☆')+'</button></div>';}
function lkStar(b){var w=b.getAttribute('data-w'),L=vocabSaved(),i=L.indexOf(w);
  if(i>=0){L.splice(i,1);b.classList.remove('on');b.textContent='☆';}
  else{addMyWord(w,b.getAttribute('data-py'),b.getAttribute('data-m'),(document.getElementById('ps-in').value||'').slice(0,40));b.classList.add('on');b.textContent='★';}
  save();renderPsMine();}
function lkRun(){var q=(document.getElementById('ps-in').value||'').trim(),o=document.getElementById('ps-out');
  if(!q){o.innerHTML='';return;}
  loadBigDict().then(function(){lkBuild();if(q!==(document.getElementById('ps-in').value||'').trim())return;var h='';
    if(/[\u3400-\u9fff]/.test(q)){
      var e=psLook(q),rel=[];if(e)h+=lkRow(q,e.py,e.en,true);
      if(!e&&q.length>1){var toks=psSeg(q).filter(function(t){return t.han&&t.e;});if(toks.length>1||(toks.length&&toks[0].t!==q))h+=toks.map(function(t){return lkRow(t.t,t.e.py,t.e.en);}).join('');}
      if(LK_LIST&&q.length<=4)for(var i=0;i<LK_LIST.length&&rel.length<12;i++){var x=LK_LIST[i];if(x[0]!==q&&x[0].indexOf(q)>=0)rel.push(x);}
      if(rel.length)h+='<div class="lk-h">含「'+esc(q)+'」的词 <span>Words with it</span></div>'+rel.map(function(x){return lkRow(x[0],x[1],x[2]);}).join('');
    } else {
      var t=lkTone(q),ql=q.toLowerCase().replace(/[^a-z ]/g,'').trim(),res=[],re=ql.length>=3?new RegExp('(^|[^a-z])'+ql,'i'):null;
      var ex=ql.length>=2?new RegExp('(^|[^a-z])'+ql+'($|[^a-z])','i'):null;
      if(LK_LIST&&t){for(var j=0;j<LK_LIST.length&&res.length<8;j++){var y=LK_LIST[j];if(y[4]===t||(ex&&ex.test(y[2].split(';')[0])))res.push(y);}
        for(var j2=0;j2<LK_LIST.length&&res.length<20;j2++){var y2=LK_LIST[j2];if(res.indexOf(y2)<0&&(y2[4].indexOf(t)===0||(re&&re.test(y2[2]))))res.push(y2);}}
      h+=res.map(function(x){return lkRow(x[0],x[1],x[2]);}).join('');
    }
    if(!h)h='<div class="f-empty">没找到 Nothing found</div>';
    h+='<details class="ps-man"><summary>找不到？自己加一个词 Add a word yourself</summary><input id="ps-mz" placeholder="词 Word"><input id="ps-mp" placeholder="拼音 Pinyin (可以不写 optional)"><input id="ps-me" placeholder="意思 Meaning"><button type="button" class="sbtn" onclick="psManual()">加入 Add</button></details>';
    o.innerHTML=h;});}
function addMyWord(zh,py,en,src,quiet){S.myWords=S.myWords||{};if(!getEntry(zh)||!DICT[zh])S.myWords[zh]={py:py||'',en:en||'',src:src||'',t:Date.now()};var L=vocabSaved();if(L.indexOf(zh)<0)L.unshift(zh);logEv('add-word',zh);}
function psManual(){var z=document.getElementById('ps-mz').value.trim(),p=document.getElementById('ps-mp').value.trim(),e=document.getElementById('ps-me').value.trim();
  if(!z||!e){toast('写上词和意思','Write the word and its meaning');return;}addMyWord(z,p,e,'');save();renderPsMine();toast('已加入：'+z,'Added: '+z);
  document.getElementById('ps-mz').value='';document.getElementById('ps-mp').value='';document.getElementById('ps-me').value='';}
function renderPsMine(){var L=vocabSaved().filter(function(w){return getEntry(w);}).slice(0,12);
  document.getElementById('ps-mine').innerHTML=L.length?'<div class="ps-mh">我的生词 <span>My words</span></div><div class="ps-chips">'+L.map(function(w){return '<button type="button" class="ps-c" onclick="speak(\''+w+'\')">'+esc(w)+'</button>';}).join('')+'</div>'
    +'<div class="ps-go"><button type="button" class="pbtn pbtn-dark" onclick="prDeck=\'v\';S.book=\'v\';save();goCards()">🔥 练这些词 Practise them</button><button type="button" class="sbtn" onclick="gmSrc=\'mine\';goGames()">🎮 用它们玩游戏 Play games</button></div>':'';}

// badges
var BADGES=[
 ['watch','🎬','看完视频','Watched the video',function(){return !!S.videoSeen;}],
 ['read','📖','读完字幕','Read the script',function(){return !!S.scriptSeen;}],
 ['s3','🔥','连续 3 天','3-day streak',function(){return (S.prBest||0)>=3;}],
 ['s7','🔥','连续 7 天','7-day streak',function(){return (S.prBest||0)>=7;}],
 ['game','🎮','玩过游戏','Played a game',function(){return !!S.gamesDone;}],
 ['game3','🏆','三个游戏都玩过','Played all 3 games',function(){var g=S.games||{};return g.match!=null&&g.fish!=null&&g.gold!=null;}],
 ['post','✏️','发了第一条笔记','First post',function(){return !!S.postDone;}],
 ['cmt','💬','写了评论','Wrote a comment',function(){return !!(S.formDone||S.commentChecked);}],
 ['wk1','📮','完成每周一帖','A weekly post',function(){return wkDoneCount()>=1;}],
 ['wk4','📬','完成 4 次每周一帖','4 weekly posts',function(){return wkDoneCount()>=4;}],
 ['real','🌏','完成真实挑战','Real-world challenge',function(){return chDoneCount()>=1;}],
 ['w10','📌','收藏 10 个生词','Saved 10 words',function(){return vocabSaved().length>=10;}]];
// Simplified rewards: only stars (daily goal) and the day streak are shown. Set BADGES_ON=true to bring badges back.
var BADGES_ON=false;
var badgeBusy=false;
function checkBadges(){if(!BADGES_ON||badgeBusy)return;badgeBusy=true;try{S.badges=S.badges||[];var nw=[];
  BADGES.forEach(function(b){if(S.badges.indexOf(b[0])<0&&b[4]()){S.badges.push(b[0]);nw.push(b);}});
  if(nw.length){S.newBadge=true;save();var b=nw[nw.length-1];toast('🏅 新徽章：'+b[1]+' '+b[2],'New badge: '+b[3]);tabDot();}}finally{badgeBusy=false;}}
function tabDot(){var t=document.querySelector('#tabbar .tab[data-scr="s-report"]');if(t)t.classList.toggle('dot',BADGES_ON&&!!S.newBadge);}

// my progress (on 我的)
function progHtml(){var r=srs(),kw=0,kp=0;L1_WORDS.forEach(function(w,i){if(r[KP+'w'+i]&&r[KP+'w'+i].b>=1)kw++;});L1_PATS.forEach(function(p,i){if(r[KP+'p'+i]&&r[KP+'p'+i].b>=1)kp++;});
  var tot=L1_WORDS.length+L1_PATS.length,pct=Math.round((kw+kp)/tot*100),deg=pct*3.6;
  var can=[[!!(S.videoSeen&&S.scriptSeen),'我能听懂、读懂一条挑战类视频','I can follow a challenge video'],[stagingDone(),'我能说出挑战类视频的几个阶段','I can name the stages of a challenge video'],
    [!!S.postDone,'我能发一条结构完整的视频笔记','I can post a well-built video note'],[!!(S.formDone||S.commentChecked),'我能写一条得体的评论和回复','I can write a fitting comment and reply'],[chDoneCount()>=1,'我能在真的小红书上互动','I can take part on the real Xiaohongshu']];
  var h='<div class="me-card"><div class="me-top"><div class="me-ring" style="background:conic-gradient(#D28440 '+deg+'deg,#F8EBDF 0)"><div><b>'+pct+'%</b><small>重点表达<br><span class="en-x">Key expressions</span></small></div></div>'
    +'<div class="me-nums"><div><b>'+kw+'<i>/'+L1_WORDS.length+'</i></b><span>重点词 Key words</span></div><div><b>'+kp+'<i>/'+L1_PATS.length+'</i></b><span>句式 Patterns</span></div><div><b>'+vocabSaved().length+'</b><span>我的生词 My words</span></div>'
    +'<div><b>🔥 '+prStreak()+'</b><span>连续天数 Day streak</span></div></div></div>'
+'</div>';
  h+='<div class="me-card"><div class="me-k">我现在能…… <span>I can now…</span></div>'+can.map(function(c){return '<div class="me-can'+(c[0]?' ok':'')+'"><span>'+(c[0]?'✓':'')+'</span><div>'+c[1]+'<small>'+c[2]+'</small></div></div>';}).join('')+'</div>';
  if(BADGES_ON)h+='<div class="me-card"><div class="me-k">徽章 <span>Badges · '+(S.badges||[]).length+'/'+BADGES.length+'</span></div><div class="bd-grid">'
    +BADGES.map(function(b){var got=(S.badges||[]).indexOf(b[0])>=0;return '<div class="bd'+(got?' got':'')+'"><span>'+b[1]+'</span><b>'+b[2]+'</b><small>'+b[3]+'</small></div>';}).join('')+'</div></div>';
  return h;}
function toolsHtml(){var row=function(i,cn,en,val,act){return '<button type="button" onclick="'+act+'">'+ico(i,20)+'<span>'+cn+' <i>'+en+'</i></span><em>'+(val||'')+' ›</em></button>';};
  var c=challNow()[0],cd=c&&S.ch&&S.ch[c.id]&&S.ch[c.id].done;
  return '<div class="pg-h">真实世界 <span>Out there</span></div><div class="mk-list">'
    +row('flag','真实挑战','Real challenge',c?(cd?'✓ 本周 This week':'本周 This week'):'','goChall()')
    +(PADLET_URL?row('people','班级墙','Class wall','↗','openWall()'):'')+'</div>'
    +'<div class="pg-h">设置 <span>Settings</span></div><div class="mk-list">'
    +row('question','使用说明','How it works','','backToHub();setTimeout(helpTour,350)')
    +row('play','发音','Voice',VOICE==='m'?'男声 Male':'女声 Female',"setVoice(VOICE==='m'?'f':'m');showReport()")
    +row('search','点词看意思','Tap a word for its meaning',lookupOn?'开 On':'关 Off','setLookup(!lookupOn);showReport()')
    +row('mail','每日提醒','Daily reminder',S.remT||'20:00','meReminder()')
    +row('book','导出学习记录','Export my record (CSV)','','exportLog()')
    +row('cards','备份和恢复进度','Back up & restore','','backupOpen()')
    +row('steps','重新开始','Start over','','resetProgress()')+'</div>';}
function meReminder(){wbOpen('<div class="wb-ph">每日提醒 <span>Daily reminder</span></div><div class="me-sub" style="margin:0 0 10px">选一个时间，加到手机日历里。<span class="en-auto"> Pick a time and add it to your calendar.</span></div><div class="me-rem"><input type="time" id="rem-t" value="'+(S.remT||'20:00')+'" onchange="S.remT=this.value;save()"><button type="button" class="pbtn" onclick="addReminder()">加到日历 <span>Add to calendar</span></button></div>');}
function siteUrl(){return /^https?:/.test(location.protocol)?location.origin+location.pathname:'https://jiahangwu2024.github.io/chinese-social-media-game/';}
function dl(name,text,type){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1000);}
function addReminder(){var t=(document.getElementById('rem-t').value||'20:00').split(':'),d=new Date();d.setDate(d.getDate()+1);
  var p=function(n){return String(n).padStart(2,'0');},day=d.getFullYear()+p(d.getMonth()+1)+p(d.getDate()),now=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',u=siteUrl();
  var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//NavCSM//Reminder//CN','BEGIN:VEVENT','UID:navcsm-daily-'+Date.now()+'@navcsm','DTSTAMP:'+now,'DTSTART:'+day+'T'+p(+t[0])+p(+t[1])+'00','DURATION:PT5M','RRULE:FREQ=DAILY',
    'SUMMARY:玩转中国社媒 · 练 3 分钟中文 🔥','DESCRIPTION:打开 app 练一组单词 Practise for 3 minutes: '+u,'URL:'+u,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:练 3 分钟中文','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  S.remT=t.join(':');logEv('reminder',S.remT);save();dl('navcsm-reminder.ics',ics,'text/calendar');toast('打开下载的文件，加到日历','Open the downloaded file to add it to the calendar');}
function exportLog(){var q=function(v){v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};
  var rows=[['name',S.name||''],['exported',new Date().toISOString()],['streak',prStreak()],['best_streak',S.prBest||0],['xp_total',S.xp||0],['words_saved',vocabSaved().length],['weekly_done',wkDoneCount()],['challenges_done',chDoneCount()],['badges',(S.badges||[]).join(' ')],[],['time','event','detail']];
  (S.log||[]).forEach(function(e){rows.push([new Date(e[0]*1000).toISOString(),e[1],e[2]]);});
  dl('navcsm-record-'+ymd(new Date())+'.csv','﻿'+rows.map(function(r){return r.map(q).join(',');}).join('\n'),'text/csv');}


// ── SHADOWING: listen, record yourself, play both back; speech recognition gives a score when the phone supports it ──
var shCur=null,shUrls={};
function shOK(){return !!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder&&window.isSecureContext);}
function shStop(){if(shCur){try{if(shCur.rec.state!=='inactive')shCur.rec.stop();}catch(e){}}}
function shMime(){var c=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'];if(!window.MediaRecorder||!MediaRecorder.isTypeSupported)return '';for(var i=0;i<c.length;i++)if(MediaRecorder.isTypeSupported(c[i]))return c[i];return '';}
// Record only (no speech recognition at the same time: on phones it takes the microphone and the recording comes out silent).
function shRec(n){var L=scLine(n);if(!L)return;
  if(shCur){var same=shCur.n===n;shStop();if(same)return;}
  try{if(audCur)audCur.pause();if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}
  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}).then(function(st){
    var mt=shMime(),chunks=[],rec;try{rec=mt?new MediaRecorder(st,{mimeType:mt}):new MediaRecorder(st);}catch(e){rec=new MediaRecorder(st);}
    var b=document.getElementById('sh-'+n),cur={n:n,rec:rec};shCur=cur;
    rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data);};
    rec.onstop=function(){st.getTracks().forEach(function(t){t.stop();});clearTimeout(cur.to);if(b){b.classList.remove('rec');b.textContent='🎤';}shCur=null;
      var type=rec.mimeType||(chunks[0]&&chunks[0].type)||mt||'audio/mp4',blob=new Blob(chunks,{type:type});
      if(!blob.size){toast('没录到声音，再试一次','No sound was recorded. Try again.');return;}
      if(shUrls[n])URL.revokeObjectURL(shUrls[n]);shUrls[n]=URL.createObjectURL(blob);shShow(n);logEv('shadow',n);shAssess(n,blob);};
    rec.start(250);if(b){b.classList.add('rec');b.textContent='⏹';}
    cur.to=setTimeout(function(){if(rec.state!=='inactive')rec.stop();},3000+prStrip(L.zh).length*500);
    var box=document.getElementById('shb-'+n);if(box)box.innerHTML='<div class="sh-live">● 正在录音，说完点 ⏹ <span>Recording — tap ⏹ when done</span></div>';
  }).catch(function(){toast('需要允许使用麦克风才能跟读','You need to allow the microphone to read along');});}
function shShow(n){var box=document.getElementById('shb-'+n);if(!box)return;
  box.innerHTML='<div class="sh-row"><button type="button" class="sh-p" onclick="scSay('+n+')">🔊 原声 <span>Original</span></button>'
    +'<button type="button" class="sh-p me" onclick="shPlay('+n+')">▶ 我的 <span>Mine</span></button>'
    +'<button type="button" class="sh-p" onclick="shRec('+n+')">🎤 再录 <span>Again</span></button></div>';}
// ── PRONUNCIATION SCORE (Azure pronunciation assessment via the course server) ──
// The recording is turned into 16 kHz mono WAV in the browser, sent with the sentence, and scored per character.
// ★ Render server address: if the Render service is renamed (e.g. -11 → -12), change ONLY this line.
var RENDER_SERVER='https://participateinchinesesocialmedia-10.onrender.com';
// On GitHub Pages the API lives on Render; when the site is served by server.py itself, use the same site.
var API_BASE=location.origin==='https://jiahangwu2024.github.io'?RENDER_SERVER:'.';
var shAssessOff=false,shCtx=null;
function shToWav(blob){
  shCtx=shCtx||new (window.AudioContext||window.webkitAudioContext)();
  return blob.arrayBuffer().then(function(buf){return new Promise(function(ok,no){shCtx.decodeAudioData(buf,ok,no);});}).then(function(au){
    var rate=16000,len=Math.max(1,Math.ceil(au.duration*rate)),off=new OfflineAudioContext(1,len,rate),src=off.createBufferSource();
    src.buffer=au;src.connect(off.destination);src.start();return off.startRendering();
  }).then(function(r){var d=r.getChannelData(0),n=d.length,out=new DataView(new ArrayBuffer(44+n*2));
    function str(o,t){for(var i=0;i<t.length;i++)out.setUint8(o+i,t.charCodeAt(i));}
    str(0,'RIFF');out.setUint32(4,36+n*2,true);str(8,'WAVE');str(12,'fmt ');out.setUint32(16,16,true);out.setUint16(20,1,true);out.setUint16(22,1,true);
    out.setUint32(24,16000,true);out.setUint32(28,32000,true);out.setUint16(32,2,true);out.setUint16(34,16,true);str(36,'data');out.setUint32(40,n*2,true);
    for(var i=0;i<n;i++){var v=Math.max(-1,Math.min(1,d[i]));out.setInt16(44+i*2,v<0?v*0x8000:v*0x7FFF,true);}
    var wav=new Blob([out],{type:'audio/wav'});wav.pcm=d;return wav;});}   // pcm: 16 kHz samples, kept for the tone check
function shAssess(n,blob){var L=scLine(n),box=document.getElementById('shb-'+n);if(!L||!box||shAssessOff||!window.OfflineAudioContext)return;
  var wait=document.createElement('div');wait.className='sh-wait';wait.innerHTML='奥莉在听你的发音… <span>Scoring…</span>';box.appendChild(wait);
  var pcm=null;
  shToWav(blob).then(function(wav){
    if(wav.size>16000*2*30)throw new Error('long');
    pcm=wav.pcm;
    return fetch(API_BASE+'/api/assess',{method:'POST',headers:{'Content-Type':'audio/wav','X-Ref-Text':encodeURIComponent(L.zh)},body:wav});
  }).then(function(r){
    if(r.status===503||r.status===404||r.status===405){shAssessOff=true;wait.remove();return;}   // scoring not set up on this server: keep plain record/playback
    return r.json().catch(function(){return {};}).then(function(j){wait.remove();
      if(!r.ok){shScoreMsg(box,j.message||'打分失败，再试一次 · Scoring failed, try again');return;}
      if(!j.ok||j.pron==null){shScoreMsg(box,'没听清楚，靠近手机再读一遍 · Couldn\u0027t hear you clearly. Move closer and try again.');return;}
      shScore(n,box,j,pcm);});
  }).catch(function(e){wait.remove();shScoreMsg(box,e&&e.message==='long'?'录音太长了，读一句就好 · Too long: read just this line':'打分失败，再试一次 · Scoring failed, try again');});}
function shScoreMsg(box,t){var d=document.createElement('div');d.className='sh-sc-msg';d.textContent=t;box.appendChild(d);}
function shTier(s){return s==null?'':s>=85?'good':s>=65?'ok':'bad';}
// Tone hints from Azure's syllable timings + our own pitch check → [{wi, ch, want, got}] (clear mismatches only)
function shTones(j,pcm){if(!pcm||!j.words)return [];var syl=[],cjk=/[\u3400-\u9fff]/;
  j.words.forEach(function(w,wi){if(w.e==='Omission'||w.e==='Insertion')return;
    var ch=Array.from(w.w||'').filter(function(c){return cjk.test(c);}),ph=w.p||[];
    if(!ch.length||ch.length!==ph.length)return;   // one Azure phoneme = one syllable, e.g. "ma 3"
    var part=w.o!=null&&w.d!=null?w.d/ph.length:null;   // no syllable times → split the word evenly
    ph.forEach(function(p,k){var m=/(\d)\s*$/.exec(p.p||''),t0=p.o!=null?p.o:part!=null?w.o+k*part:null,dd=p.d!=null?p.d:part;
      syl.push({wi:wi,ch:ch[k],tone:m?+m[1]:5,t0:t0,t1:t0!=null&&dd!=null?t0+dd:null,ps:p.s});});});
  if(!syl.length||syl.some(function(y){return y.t0==null||y.t1==null;}))return [];   // server without timings
  var res;try{res=toneCheck(pcm,16000,syl);save();}catch(e){return [];}
  return res.map(function(r,k){return {wi:syl[k].wi,ch:r.ch,want:r.want,got:r.got,ok:r.ok};})
    .filter(function(r){return !r.ok;});}
function shScore(n,box,j,pcm){
  var best=(S.shBest=S.shBest||{}),prev=best[n];if(prev==null||j.pron>prev){best[n]=j.pron;save();}
  logEv('assess',n+':'+j.pron);
  var tones=shTones(j,pcm),toneW={};tones.forEach(function(t){toneW[t.wi]=1;});
  if(tones.length)logEv('tone',n+':'+tones.map(function(t){return t.ch+t.want+'>'+t.got;}).join(','));
  var chars=(j.words||[]).map(function(w,wi){var cls=(w.e==='Omission'?'miss':w.e==='Insertion'?'extra':shTier(w.s))+(toneW[wi]?' tone':'');
      return '<button type="button" class="sh-ch '+cls+'" onclick="speak('+JSON.stringify(w.w).replace(/"/g,'&quot;')+')" title="'+(w.s==null?'':w.s+' 分')+'">'+esc(w.w)+'</button>';}).join('');
  var weak=(j.words||[]).filter(function(w){return w.e!=='Insertion'&&(w.e==='Omission'||(w.s!=null&&w.s<65));}).slice(0,3);
  var tip=weak.length?'<div class="sh-tip">多练练：'+weak.map(function(w){return '「'+esc(w.w)+'」'+(w.e==='Omission'?'(漏读)':'');}).join('')+'<span>点字可以听标准发音 · Tap a word to hear it</span></div>'
    :tones.length?'<div class="sh-tip good">每个字的音都读得不错，再注意一下声调。<span>The sounds are good, now check the tones.</span></div>'
    :'<div class="sh-tip good">每个字都读得不错！<span>Every word sounds good!</span></div>';
  var bar=function(cn,en,v){return '<div class="sh-m"><span>'+cn+' <i>'+en+'</i></span><b>'+(v==null?'–':v)+'</b><em><i class="'+shTier(v)+'" style="width:'+(v||0)+'%"></i></em></div>';};
  var d=document.createElement('div');d.className='sh-score';
  d.innerHTML='<div class="sh-big '+shTier(j.pron)+'"><b>'+j.pron+'</b><span>发音分<br><i>Score</i></span>'+(prev!=null&&j.pron>prev?'<em>↑ 比上次高 Better!</em>':'')+'</div>'
    +'<div class="sh-ms">'+bar('准确','Accuracy',j.accuracy)+bar('流利','Fluency',j.fluency)+bar('完整','Completeness',j.completeness)+'</div>'
    +'<div class="sh-chars">'+chars+'</div>'+tip
    +(tones.length?'<div class="sh-tone"><b>声调提示（参考）<i>Tone hint (estimate)</i></b>'+tones.slice(0,3).map(function(t){var a=TONE_NAMES[t.want],g=TONE_NAMES[t.got];
        return '<p>「'+esc(t.ch)+'」应该是'+a[0]+'（'+a[2]+'），听起来像'+g[0]+'（'+g[2]+'）<span>should be '+a[1]+', sounded '+g[1]+'</span></p>';}).join('')+'</div>':'');
  box.appendChild(d);
  if(typeof fxJudge==='function'&&j.pron>=85)fxJudge(true);}
// ── TONE CHECK ──────────────────────────────────────────────────────────────
// Azure scores sounds but barely notices tones, so tones are checked here from the pitch curve.
// 1) YIN pitch tracking on the 16 kHz recording; 2) each syllable's time span comes from Azure;
// 3) the curve (in semitones vs the speaker's middle pitch) is checked against what each tone allows.
// Only clear mismatches are reported, as a hint. Tested on the app's 1,555 packaged female clips:
// single syllables ≈2% false alarms, ≈74% of wrong tones caught (2nd vs 3rd tone is the weak spot).
var TONE_NAMES={1:['第一声','high and level','高平 ¯'],2:['第二声','rising','上升 ˊ'],3:['第三声','low / dipping','低降升 ˇ'],4:['第四声','falling','下降 ˋ']};
function toneF0(x,sr){   // → {t:[sec], f:[Hz or 0]} every 10 ms
  // low-pass ~400 Hz (two biquad passes) so YIN locks onto the fundamental, also for low or creaky voices
  var y=new Float32Array(x),w0=2*Math.PI*400/sr,al=Math.sin(w0)/(2*0.7071),cs=Math.cos(w0),a0=1+al,
      b0=(1-cs)/2/a0,b1=(1-cs)/a0,b2=b0,a1=-2*cs/a0,a2=(1-al)/a0;
  for(var pass=0;pass<2;pass++){var x1=0,x2=0,y1=0,y2=0;for(var i=0;i<y.length;i++){var v=y[i],o=b0*v+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=v;y2=y1;y1=o;y[i]=o;}}
  x=y;
  var W=Math.round(sr*0.04),H=Math.round(sr*0.01),tmin=Math.floor(sr/450),tmax=Math.ceil(sr/65),d=new Float32Array(tmax+1),t=[],f=[],rr=[];
  for(var s=0;s+W+tmax<x.length;s+=H){var e=0;for(var i=0;i<W;i++)e+=x[s+i]*x[s+i];rr.push(Math.sqrt(e/W));}
  var gate=(rr.slice().sort(function(p,q){return p-q;})[Math.floor(rr.length*0.95)]||0)*0.12,k=0;
  for(var s=0;s+W+tmax<x.length;s+=H,k++){
    t.push((s+W/2)/sr);if(rr[k]<gate){f.push(0);continue;}
    for(var tau=1;tau<=tmax;tau++){var sum=0;for(var i=0;i<W;i++){var v=x[s+i]-x[s+i+tau];sum+=v*v;}d[tau]=sum;}
    var run=0,best=-1;for(var tau=1;tau<=tmax;tau++){run+=d[tau];d[tau]=run?d[tau]*tau/run:1;}
    for(var tau=tmin;tau<=tmax;tau++){if(d[tau]<0.2){while(tau+1<=tmax&&d[tau+1]<d[tau])tau++;best=tau;break;}}
    if(best<0){var mn=1;for(var tau=tmin;tau<=tmax;tau++)if(d[tau]<mn){mn=d[tau];best=tau;}if(mn>0.45){f.push(0);continue;}}
    var a=d[best-1]||d[best],b=d[best],c=d[best+1]||d[best],den=a-2*b+c,sh=den?0.5*(a-c)/den:0;
    f.push(sr/(best+sh));}
  // repair octave jumps against a local median, then smooth with a 5-point median
  for(var i=0;i<f.length;i++){if(!f[i])continue;var nb=[];for(var j=Math.max(0,i-6);j<=Math.min(f.length-1,i+6);j++)if(f[j])nb.push(f[j]);nb.sort(function(p,q){return p-q;});var m=nb[nb.length>>1];
    if(f[i]>m*1.7)f[i]/=2;else if(f[i]<m*0.6)f[i]*=2;}
  var g=f.slice();for(var i=0;i<f.length;i++){if(!f[i])continue;var w=[];for(var j=i-2;j<=i+2;j++)if(f[j])w.push(f[j]);w.sort(function(p,q){return p-q;});g[i]=w[w.length>>1];}
  return {t:t,f:g};}
function toneRef(fs){var v=fs.filter(function(x){return x>0;}).sort(function(a,b){return a-b;});return v.length?v[v.length>>1]:0;}
function toneFeat(c){var cut=Math.floor(c.length*0.12);c=c.slice(cut,c.length-cut);if(c.length<5)return null;
  var n=c.length,q=Math.max(1,Math.round(n/4)),avg=function(a){return a.reduce(function(p,v){return p+v;},0)/a.length;};
  return {c:c,s:avg(c.slice(0,q)),e:avg(c.slice(n-q)),mean:avg(c),mn:Math.min.apply(null,c)};}
// true = the curve clearly is NOT tone t. last: final syllable of a phrase (pitch naturally sinks there).
// lvl=false: no trustworthy middle pitch yet, so only the shape is judged, not how high or low it is.
function toneBad(f,t,last,lvl){var sl=f.e-f.s,rise=f.e-f.mn;
  if(t===1)return sl>3.5||(!last&&(-sl>4.5||(lvl&&f.mean<-4.5)));
  if(t===2)return last?(rise<0.5&&sl<-1):(rise<0.6&&sl<0.6);
  if(t===3)return (lvl&&f.mean>0&&f.mn>-2&&rise<3)||(!last&&f.s>0&&-sl>4);
  if(t===4)return sl>-1;}
// nearest typical shape (level, slope, dip) — only used to say what it sounded like
function toneNearest(f,lvl){var v=[f.mean,f.e-f.s,Math.min(f.s,f.e)-f.mn],T={1:[[1.3,0.3,0]],2:[[-4.5,3.3,0.3]],3:[[-5.6,0,0.5],[-4,2,2.5]],4:[[-0.7,-6.5,0]]},best=0,bd=1e9;
  for(var t=1;t<=4;t++)T[t].forEach(function(p){var dd=(lvl?0.15:0)*(v[0]-p[0])*(v[0]-p[0])+(v[1]-p[1])*(v[1]-p[1])+(v[2]-p[2])*(v[2]-p[2]);if(dd<bd){bd=dd;best=t;}});
  return best;}
// expected tones after tone sandhi: 3+3 → 2+3; 一 and 不 change before certain tones; 5 = neutral (not checked)
function toneSandhi(syl){var out=syl.map(function(x){return x.tone;});
  for(var i=0;i<out.length-1;i++){var nx=syl[i+1].tone;
    if(syl[i].tone===3&&nx===3)out[i]=2;
    if(syl[i].ch==='不'&&nx===4)out[i]=2;
    if(syl[i].ch==='一'&&nx>=1&&nx<=5)out[i]=nx===4?2:4;}
  return out;}
// syl: [{ch, tone, t0, t1}] (seconds); x: Float32Array at rate sr → [{ch, want, got, ok}] (ok=false: clear mismatch)
function toneCheck(x,sr,syl){var tr=toneF0(x,sr),want=toneSandhi(syl),own=toneRef(tr.f);if(!own)return [];
  // middle pitch: this recording's own (needs ≥3 syllables to mean much) blended with the learner's running one
  var keep=S.f0ref||0,lvl=!!keep||syl.length>=3,ref=keep&&syl.length>=3?Math.exp((Math.log(keep)+Math.log(own))/2):keep||own;
  if(syl.length>=2)S.f0ref=keep?Math.exp(0.8*Math.log(keep)+0.2*Math.log(own)):own;
  return syl.map(function(y,k){var r={ch:y.ch,want:want[k],got:null,ok:true};if(!(want[k]>=1&&want[k]<=4))return r;
    var c=[];for(var i=0;i<tr.t.length;i++)if(tr.t[i]>=y.t0&&tr.t[i]<=y.t1&&tr.f[i])c.push(12*Math.log(tr.f[i]/ref)/Math.LN2);
    var f=toneFeat(c);if(!f)return r;var last=syl.length>1&&k===syl.length-1;
    r.got=toneNearest(f,lvl);
    if(toneBad(f,want[k],last,lvl)&&r.got!==want[k]&&!toneBad(f,r.got,last,lvl))r.ok=false;
    return r;});}
function tonePinyinNum(py){var m={'ā':1,'á':2,'ǎ':3,'à':4,'ē':1,'é':2,'ě':3,'è':4,'ī':1,'í':2,'ǐ':3,'ì':4,'ō':1,'ó':2,'ǒ':3,'ò':4,'ū':1,'ú':2,'ǔ':3,'ù':4,'ǖ':1,'ǘ':2,'ǚ':3,'ǜ':4};for(var i=0;i<py.length;i++)if(m[py[i]])return m[py[i]];return 5;}
function shPlay(n){if(!shUrls[n])return;try{if(audCur)audCur.pause();if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}var a=new Audio();a.preload='auto';a.src=shUrls[n];a.volume=1;audCur=a;var p=a.play();if(p&&p.catch)p.catch(function(){toast('播放不了，请检查手机是否静音','Can\u0027t play. Please check whether your phone is on silent.');});}


// ══ DAILY PROGRESS: goal ring, what I learned today, green words, weekly recap ══
var GOAL=30,goalBusy=false;
function keyPct(){var r=srs(),n=0;L1_WORDS.forEach(function(w,i){if(r[KP+'w'+i]&&r[KP+'w'+i].b>=1)n++;});L1_PATS.forEach(function(p,i){if(r[KP+'p'+i]&&r[KP+'p'+i].b>=1)n++;});return Math.round(n/(L1_WORDS.length+L1_PATS.length)*100);}
function dayLog(){var t=ymd(new Date());if(!S.day||S.day.d!==t)S.day={d:t,words:[],p0:keyPct()};return S.day;}
function dayLearn(w){var d=dayLog();if(d.words.indexOf(w)<0)d.words.push(w);}
function goalCheck(){if(goalBusy)return;goalBusy=true;try{
  var xp=prToday().xp,t=ymd(new Date()),d=dayLog();
  S.hist=S.hist||{};S.hist[t]={xp:xp,w:d.words.length};
  var ks=Object.keys(S.hist).sort();if(ks.length>70)ks.slice(0,ks.length-70).forEach(function(k){delete S.hist[k];});
  if(xp>=goalXP()&&S.goalDay!==t){S.goalDay=t;prBumpStreak();setTimeout(goalPop,700);}
  goalTile();}catch(e){}finally{goalBusy=false;}}
function ringSvg(p,size,done){var r=(size-6)/2,c=2*Math.PI*r;
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" aria-hidden="true"><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="#F7E9DC" stroke-width="5"/>'
    +'<circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="'+(done?'#50843E':'#D28440')+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+(c*(1-Math.min(1,p)))+'" transform="rotate(-90 '+size/2+' '+size/2+')"/></svg>';}
function goalTile(){var el=document.getElementById('qk-ring');if(!el)return;var GOAL=goalXP(),xp=prToday().xp,done=xp>=GOAL;
  el.innerHTML=ringSvg(xp/GOAL,38,done)+'<i>'+(done?'✓':Math.min(99,Math.round(xp/GOAL*100))+'%')+'</i>';el.classList.toggle('done',done);
  var t=document.getElementById('qk-goal-t');if(t)t.textContent=(done?'完成 Done':Math.min(xp,GOAL)+'/'+GOAL+' 颗星')+' · 🔥'+prStreak();}
function todayHtml(){var d=dayLog(),p=keyPct(),h='';
  if(d.words.length)h+='<div class="td-k">今天学会了 <span>Learned today</span> · '+d.words.length+'</div><div class="td-w">'+d.words.slice(-12).map(function(w){return '<button type="button" onclick="speak(\''+w+'\')">'+esc(w)+'</button>';}).join('')+'</div>';
  if(p>d.p0)h+='<div class="td-p">铁蛋视频的重点词 <b>'+d.p0+'% → '+p+'%</b><small>Key expressions in Tyler\'s video</small></div>';
  return h?'<div class="td">'+h+'</div>':'';}
function popShow(html){var el=document.getElementById('pop');el.innerHTML='<div class="pop-card">'+html+'</div>';el.hidden=false;}
function popHide(){var el=document.getElementById('pop');el.hidden=true;el.innerHTML='';}
function goalPop(){setTimeout(function(){olGuideScarf();ollie('happy');},300);popShow('<div class="pop-ring">'+ringSvg(1,96,true)+'<i>✓</i></div><div class="pop-t">今日目标完成！<span>Daily goal reached!</span></div>'
  +'<div class="pop-s">🔥 连续 '+prStreak()+' 天 <span>'+prStreak()+'-day streak</span></div>'+todayHtml()
  +'<button type="button" class="pbtn" onclick="popHide()">太好了 <span>Nice!</span></button>');
  try{confetti(window.innerWidth/2,window.innerHeight*0.35,40);}catch(e){}}
// weekly recap: first visit of a new week shows last week
function weekStart(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return x;}
function recapCheck(){var ws=ymd(weekStart(new Date()));if(S.recapWeek===ws)return;var first=!S.recapWeek;S.recapWeek=ws;save();if(first)return;
  var a=weekStart(new Date());a.setDate(a.getDate()-7);var from=ymd(a),b=new Date(a);b.setDate(b.getDate()+6);var to=ymd(b);
  var days=0,w=0,xp=0;Object.keys(S.hist||{}).forEach(function(k){if(k>=from&&k<=to){var h=S.hist[k];if(h.xp>0||h.w>0)days++;w+=h.w||0;xp+=h.xp||0;}});
  if(!days)return;
  var t0=a.getTime()/1000,t1=t0+7*86400,cm=0,gm=0;(S.log||[]).forEach(function(e){if(e[0]>=t0&&e[0]<t1){if(e[1]==='weekly-done'||e[1]==='challenge-done')cm++;if(e[1]==='game')gm++;}});
  setTimeout(function(){popShow('<div class="pop-big">📅</div><div class="pop-t">上周回顾 <span>Last week</span></div><div class="rc-grid">'
    +'<div><b>'+days+'</b><span>天 · days</span></div><div><b>'+w+'</b><span>个新词 · new words</span></div><div><b>'+xp+'</b><span>星星</span></div><div><b>'+(cm+gm)+'</b><span>评论和游戏 · posts &amp; games</span></div></div>'
    +'<div class="pop-s">新的一周，继续加油！ <span>Keep it going this week!</span></div><button type="button" class="pbtn" onclick="popHide()">开始 <span>Let\'s go</span> →</button>');},900);}


// ── Teacher audio check: open the site with ?audiocheck to listen to every key clip in both voices ──
function audioCheck(){var it=[],seen={};var add=function(g,zh,py){if(!zh||seen[zh])return;seen[zh]=1;it.push([g,zh,py||'']);};
  ['待','溜','太溜','一行','发帖','帖','似的','觉着','寻思','大爷','老婆','头发','染发','弹幕','露脸','眼熟','还是','得'].forEach(function(w){var e=getEntry(w);if(e)add('多音字 Tricky readings',w,e.py);});
  L1_WORDS.forEach(function(w){add('Lesson 1 重点词',w[0],w[1]);});
  SITE_WORDS.forEach(function(w){add('小红书常用词',w[0],w[1]);});
  WEEKLY.forEach(function(w){w.words.forEach(function(x){add('每周一帖',x[0],x[1]);});add('每周一帖',w.text.replace(/\[[^\]]*\]/g,''),'');});
  SCRIPT.forEach(function(L){add('字幕原句',L.zh,'');});
  var h='<div class="ac"><div class="ac-h">语音检查 Audio check <button type="button" onclick="document.querySelector(\'.ac\').remove()">✕</button></div><div class="ac-n">点 ▶ 听，读错的点「✗」，最后复制清单发给 Claude。</div>',g='';
  it.forEach(function(x,i){if(x[0]!==g){g=x[0];h+='<div class="ac-g">'+esc(g)+'</div>';}
    h+='<div class="ac-r" id="ac'+i+'"><div class="ac-t"><b>'+esc(x[1])+'</b><i>'+esc(x[2])+'</i></div><button type="button" onclick="acPlay('+i+',\'f\')">▶女</button><button type="button" onclick="acPlay('+i+',\'m\')">▶男</button><button type="button" class="ac-x" onclick="this.parentNode.classList.toggle(\'bad\')">✗</button></div>';});
  h+='<button type="button" class="pbtn" onclick="acCopy()">复制读错的 Copy the wrong ones</button><div id="ac-out"></div></div>';
  window._ac=it;document.body.insertAdjacentHTML('beforeend',h);}
function acPlay(i,v){var old=VOICE;VOICE=v;speak(window._ac[i][1]);VOICE=old;}
function acCopy(){var L=[];document.querySelectorAll('.ac-r.bad').forEach(function(r){var x=window._ac[+r.id.slice(2)];L.push(x[1]);});var t=L.length?'读错的：'+L.join('、'):'全部读对了';
  document.getElementById('ac-out').textContent=t;try{navigator.clipboard.writeText(t).catch(function(){});}catch(e){}}
if(/[?&]audiocheck/.test(location.search))setTimeout(audioCheck,800);


// ══ PRACTICE VIDEOS: more challenge videos after Tyler's. Content comes from content.json → "videos". ══
var VIDEOS=[],VWORDS={},vdCur=null,vdStep=0,VD_STG={'预告':'Preview','打招呼':'Greeting','动机':'Motivation','挑战设定':'Challenge set-up','准备':'Preparation','挑战过程':'Challenge process','结果':'Result','结尾':'Closing'};
var VD_STEPS=[['看视频','Watch'],['关键句','Key lines'],['生词','Words'],['语法','Grammar'],['结构题','Structure']];
function vidList(){return VIDEOS.filter(function(v){return v&&v.id&&(!v.draft||TEACHER);});}
function vidState(id){S.vid=S.vid||{};return S.vid[id]||(S.vid[id]={});}
function vidDone(id){var v=VIDEOS.filter(function(x){return x.id===id;})[0],st=vidState(id);if(!v)return false;var q=v.questions||[];return !!st.seen&&(!q.length||(st.q&&q.every(function(_,i){return st.q[i]!=null;})));}
function vidItems(){var out=[];vidList().forEach(function(v){
  (v.words||[]).forEach(function(w,i){var ex=w[3]?{zh:w[3],en:w[4]||'',vid:v.id}:null;
    if(!ex)(v.lines||[]).some(function(L){if(L.zh.indexOf(w[0])>=0){ex={zh:L.zh,en:L.en||'',vid:v.id};return true;}});
    out.push({k:v.id+'w'+i,t:'w',vid:v.id,zh:w[0],py:w[1],en:w[2],ex:ex});});
  (v.patterns||[]).forEach(function(p,i){out.push({k:v.id+'p'+i,t:'p',vid:v.id,zh:p.zh,py:'',en:p.en,ex:p.ex?{zh:p.ex,en:p.ex_en||'',vid:v.id}:null,frags:p.frags||String(p.zh).split(/……|…/).filter(Boolean)});});});
  return out;}
function lineOf(x){if(x.ex)return x.ex;return x.line?scLine(x.line):null;}
function lineMk(L){return L.plain?esc(L.zh):L.vid?vidMk(L.zh,L.vid):scMarkup(L.n,L.zh);}
function vidMk(zh,id){var v=VIDEOS.filter(function(x){return x.id===id;})[0],marks=new Array(zh.length).fill('');if(!v)return esc(zh);var R=srs();
  (v.words||[]).forEach(function(w,wi){var c=(R[id+'w'+wi]&&R[id+'w'+wi].b>=1)?'kw ok':'kw',i=zh.indexOf(w[0]);while(i>=0){for(var k=0;k<w[0].length;k++)marks[i+k]=marks[i+k]||c;i=zh.indexOf(w[0],i+w[0].length);}});
  var h='',cur=null,buf='';for(var i=0;i<zh.length;i++){if(marks[i]!==cur){if(buf)h+=cur?'<span class="'+cur+'">'+esc(buf)+'</span>':esc(buf);buf='';cur=marks[i];}buf+=zh[i];}
  if(buf)h+=cur?'<span class="'+cur+'">'+esc(buf)+'</span>':esc(buf);return h;}
function syncVideos(){VWORDS={};vidList().forEach(function(v){(v.words||[]).forEach(function(w){VWORDS[w[0]]=[w[1],w[2]];});});
  var P1=(PATH_FULL||PATH)[1];P1.tasks=P1.tasks.filter(function(t){return t.k.indexOf('vid-')!==0;});}
function vtOpen(t){try{return (JSON.parse(sessionStorage.getItem('navcsm-vt')||'{}'))[t];}catch(e){return false;}}
function vtSave(el){try{var o=JSON.parse(sessionStorage.getItem('navcsm-vt')||'{}');o[el.getAttribute('data-t')]=el.open;sessionStorage.setItem('navcsm-vt',JSON.stringify(o));}catch(e){}}
var VD_CN=['','一','二','三','四'];
function coreVid(n){return vidList().filter(function(v){return v.core===n;})[0];}
function coreCard(n,t,ten){var v=COURSES[n];
  return '<article class="core-video-card'+(v?' active':'')+'"><div class="core-video-top"><span class="core-video-num">0'+n+'</span><div><h3>精讲视频'+VD_CN[n]+'<span class="en-x uv-en">In-depth video '+n+'</span></h3><p>'+(v?esc(v.title)+' · '+esc(v.creator):t+' · 内容制作中<span class="en-x uv-en">'+ten+' · In production</span>')+'</p></div></div>'
    +(v?'<button type="button" onclick="openCourse('+n+')">进入课程 →</button>':'<button type="button" disabled>即将开放</button>')+'</article>';}
function unitCardHtml(){var r=unitReady()||TEACHER,n=unitCount(),pg=unitProgress();
  return '<article class="unit-proj-card'+(r?' ready':'')+'"><div class="core-video-top"><span class="core-video-num">'+ico(r?'cloud':'lock',20,1.9)+'</span><div><h3>单元任务 · 发帖和评论<span class="en-x uv-en">Unit project: post &amp; comment</span></h3><p>'
    +(r?'比较三个视频，规划并发你自己的挑战视频，再写评论。已完成 '+pg[0]+' / '+pg[1]+'<span class="en-x uv-en">Compare the three videos, plan and post your own challenge video, then comment. '+pg[0]+' / '+pg[1]+' done</span>'
       :'学完三个精讲视频的 Lesson 1–3 以后开放。已完成 '+n+' / 3<span class="en-x uv-en">Opens after Lessons 1–3 of all three videos. '+n+' / 3 done</span>')
    +'</p><div class="up-dots">'+[1,2,3].map(function(k){return '<i class="'+(vidFin(k)?'on':'')+'">'+VD_CN[k]+'</i>';}).join('')+'</div></div></div>'
    +'<button type="button" onclick="openUnitProject()">'+(r?(pg[0]?'继续 →':'开始 →'):'看看任务 →')+'</button></article>';}
function renderChallengeVideoHub(){var box=document.getElementById('challenge-video-content');if(!box)return;var list=vidList().filter(function(v){return !v.core;});
  var vCard=function(v,i){var done=vidDone(v.id);return '<article class="textbook-video-card"><span class="tv-icon">▶</span><div class="tv-info"><b>'+esc(v.title||('更多视频 '+(i+1)))+'</b><small>'+esc(v.creator||'更多视频 · 自主学习和练习')+(done?' · 已完成 ✓':'')+'</small></div><button type="button" onclick="goVideo(\''+escAttr(v.id)+'\')">'+(done?'复习':'开始')+' →</button></article>';};var TOPICS=[['food','中国美食','Chinese food'],['life','生活体验','Life experiences'],['custom','中国民俗','Chinese folk customs']];var extra=list.length?(function(){var h='',used={};TOPICS.forEach(function(T){var g=list.filter(function(v){return v.topic===T[0];});if(!g.length)return;g.forEach(function(v){used[v.id]=1;});h+='<details class="vt-group" data-t="'+T[0]+'"'+(vtOpen(T[0])?' open':'')+' ontoggle="vtSave(this)"><summary class="vt-head">'+T[1]+'<span class="en-x"> '+T[2]+'</span><small>'+g.length+' 个视频</small><i class="vt-chev" aria-hidden="true"></i></summary><div class="textbook-video-list">'+g.map(vCard).join('')+'</div></details>';});var rest=list.filter(function(v){return !used[v.id];});if(rest.length)h+='<div class="vt-group"><div class="textbook-video-list">'+rest.map(vCard).join('')+'</div></div>';return h;})():'<div class="textbook-empty">📚<br><b>更多视频会收录在这里</b><br>可以自己学习和练习，不影响主课进度。<span class="en-x uv-en">More videos will be collected here. Study and practice them on your own; they do not affect main-lesson progress.</span></div>';
  box.innerHTML='<section class="unit-video-section"><div class="unit-video-head"><div><p>Unit 1 的主课视频。选择一条精讲视频，进入语言基础课程页面。<span class="en-x uv-en">Unit 1 main-lesson videos. Choose an in-depth video to enter the language basics lesson page.</span></p></div>'+olPeekButtonHtml()+'</div><div class="core-video-grid">'
    +'<article class="core-video-card active"><div class="core-video-top"><span class="core-video-num">01</span><div><h3>精讲视频一<span class="en-x uv-en">In-depth video 1</span></h3><p>已开放 · 点击进入语言基础课程。<span class="en-x uv-en">Open · Tap to enter the language basics lesson.</span></p></div></div><button type="button" onclick="openGuidedVideo()">进入课程 →</button></article>'
    +coreCard(2,'一周只嗦粉，外国人受得了吗？','Only rice noodles for a week: can a foreigner take it?')
    +coreCard(3,'用 100 块逛德国超市','A German supermarket on 100 yuan')+'</div>'+unitCardHtml()
    +'<section class="textbook-section"><div class="video-shelf-title">更多视频<span>自主学习和练习</span><span class="en-x"> More videos</span></div><p class="textbook-note">其他视频可以自己学习和练习，不影响主课进度。<span class="en-x uv-en">Other videos can be studied and practiced on your own; they do not affect main-lesson progress.</span></p><div class="vt-wrap">'+extra+'</div></section></section>';if(typeof enBtnCheck==='function')enBtnCheck();}
function goVideo(id){var v=vidList().filter(function(x){return x.id===id;})[0];if(!v)return;vdCur=v;var st=vidState(id);vdStep=Math.min(st.step||0,VD_STEPS.length-1);setLvBadge(0);renderVideo();show('s-video');logEv('video',id);}
function vdGo(n){vdStep=Math.max(0,Math.min(n,VD_STEPS.length-1));var st=vidState(vdCur.id);st.step=vdStep;if(vdStep>0)st.seen=true;save();renderVideo();window.scrollTo(0,0);hbRefresh();}
function renderVideo(){var v=vdCur,st=vidState(v.id),i=vidList().indexOf(v),h='',lite=!(v.lines&&v.lines.length),STP=lite?[['看视频','Watch'],['想一想','Think']]:VD_STEPS;if(lite&&vdStep>1)vdStep=1;var sx=lite&&vdStep>=1?4:vdStep;
  h+='<div class="chip">'+(v.core?'精讲视频'+VD_CN[v.core]+' · In-depth video '+v.core:'更多视频 · 自主学习和练习 ')+(v.draft?' · 草稿 Draft':'')+'</div>';
  h+='<div class="vd-steps">'+STP.map(function(x,k){return '<button type="button" class="'+(k===vdStep?'on':(k<vdStep?'done':''))+'" onclick="vdGo('+k+')"><b>'+(k<vdStep?'✓':k+1)+'</b><span>'+x[0]+'</span></button>';}).join('')+'</div>';
  var nxt=function(lbl,en){return '<button type="button" class="pbtn vd-next" onclick="vdGo('+(vdStep+1)+')">'+lbl+' <span>'+en+'</span> →</button>';};
  if(sx===0){
    h+='<div class="vd-card"><div class="vd-t">'+esc(v.title||'')+'</div>'+(v.creator?'<div class="vd-by">'+esc(v.creator)+'</div>':'')
      +(v.intro?'<div class="vd-intro" data-en="'+escAttr(v.intro_en||'')+'">'+esc(v.intro)+'</div>':'')
      +(v.think?'<div class="vd-intro vd-think" data-en="'+escAttr(v.think_en||'')+'">💡 '+esc(v.think)+'</div>':'')+(v.link?'<a class="pbtn vd-watch" href="'+escAttr(v.link)+'" target="_blank" rel="noopener">▶ 在小红书看 <span>Watch on Xiaohongshu</span></a>':'')+'</div>'
      +nxt('看完了','Done watching');}
  else if(sx===1){
    h+='<div class="rd-tools"><button type="button" class="rd-tool'+(st.en?' on':'')+'" onclick="vidState(vdCur.id).en=!vidState(vdCur.id).en;save();renderVideo()">🌐 English</button></div><div class="rd-chat">'
      +(v.lines||[]).map(function(L,k){var sd=(L.stage&&(k===0||v.lines[k-1].stage!==L.stage))?'<div class="vd-stage"><span>'+esc(L.stage)+'<span class="en-x"> '+(VD_STG[L.stage]||'')+'</span></span></div>':'';return sd+'<div class="rd-msg vd-line'+(st.en?' en-on':'')+'" id="vl-'+k+'"><span class="rd-av" style="background:#5C949C">'+esc((L.sp||'博').charAt(0))+'</span><div class="rd-bub">'+(L.sp?'<div class="rd-sp">'+esc(L.sp)+'</div>':'')
        +(L.orig?'<div class="sc-orig">英文原话 Said in English: '+esc(L.orig)+'</div>':'')+'<div class="sc-zh">'+vidMk(L.zh,v.id)+'</div>'+(L.act?'<div class="sc-act">（'+esc(L.act)+'）</div>':'')+'<div class="sc-en">'+esc(L.en||'')+(L.acte?' <i>('+esc(L.acte)+')</i>':'')+'</div><div class="rd-acts"><button type="button" class="sc-btn" onclick="speak(vdCur.lines['+k+'].zh)">🔊</button><button type="button" class="sc-btn en" onclick="document.getElementById(\'vl-'+k+'\').classList.toggle(\'en-on\')">EN</button></div></div></div>';}).join('')+'</div>'
      +nxt('下一步：生词','Next: words');}
  else if(sx===2){
    h+='<div class="vd-list">'+(v.words||[]).map(function(w){var on=vocabSaved().indexOf(w[0])>=0;return '<div class="lk-row"><button type="button" class="lk-say" onclick="speak(\''+w[0]+'\')">'+esc(w[0])+'</button><div class="lk-b"><i>'+esc(w[1])+'</i><small>'+esc(w[2])+'</small></div></div>';}).join('')+'</div>'
      +'<button type="button" class="sbtn" onclick="prDeck=\'vid:'+v.id+'\';S.book=prDeck;save();goCards();startRound()">🔥 练这些词 <span style="font-weight:500;color:var(--ink3)">Practise these words</span></button>'
      +nxt('下一步：语法','Next: grammar');}
  else if(sx===3){
    h+=(v.patterns||[]).map(function(p,k){return '<div class="vd-pat"><div class="vd-pz">'+esc(p.zh)+' <i class="en-x">'+esc(p.en)+'</i></div>'+(p.note?'<div class="vd-pn" data-en="'+escAttr(p.note_en||'')+'">'+esc(p.note)+'</div>':'')
      +(p.ex?'<div class="vd-pe"><span class="sc-zh">'+vidMk(p.ex,v.id)+'</span> <button type="button" class="sc-btn" onclick="speak(vdCur.patterns['+k+'].ex)">🔊</button><div class="sc-en">'+esc(p.ex_en||'')+'</div></div>':'')+'</div>';}).join('')
      +nxt('下一步：结构题','Next: structure questions');}
  else{
    var qs=v.questions||[];st.q=st.q||{};
    h+=qs.map(function(q,k){var pk=st.q[k];return '<div class="wk-step"><div class="vd-qk">'+({genre:'结构 Structure',vocab:'词汇 Words',grammar:'语法 Grammar',mode:'听到·读到·看到 Hear·read·see'}[q.type]||'问题 Question')+'</div><div class="rd-q" data-en="'+escAttr(q.en||'')+'">'+esc(q.zh)+'</div><div class="rd-opts">'
      +q.opts.map(function(o,j){return '<button type="button" class="rd-opt'+(pk!=null?(j===q.ans?' ok':(j===pk?' no':' dim')):'')+'"'+(pk!=null?' disabled':'')+' onclick="vdPick('+k+','+j+')">'+esc(o[0])+(pk!=null&&o[1]?'<small class="wk-oe">'+esc(o[1])+'</small>':'')+'</button>';}).join('')+'</div>'
      +(pk!=null&&q.why?'<div class="vd-why" data-en="'+escAttr(q.why_en||'')+'">'+(pk===q.ans?'🎉 ':'💡 ')+esc(q.why)+'</div>':'')+'</div>';}).join('');
    if(vidDone(v.id))h+='<div class="wk-done">🎉 这条视频完成了！ <span>Video done!</span></div><button type="button" class="pbtn" onclick="goChallengeVideos()">返回视频目录 <span>Back to video list</span> →</button>';}
  var b=document.getElementById('vd-body');b.innerHTML=h;addEnToggles(b);scheduleWrap();}
function vdPick(k,j){var st=vidState(vdCur.id);st.q=st.q||{};if(st.q[k]!=null)return;st.q[k]=j;var q=vdCur.questions[k];
  if(j===q.ans){fxJudge(true);var d=prToday();d.xp+=5;S.xp=(S.xp||0)+5;}else fxJudge(false);prBumpStreak();save();renderVideo();renderHub();}

// ── TASK NAV: every task can go to the previous or next task, or back to this unit's home ──
var SCR_KEY={'s-l1':'watch','s-script':'script','s-cards':'cards','s-games':'games','s-quiz':'quiz','s-staging':'stage','s-staging-summary':'stage','s-modes':'modes','s-choices':'choices',
  's-l2':'read','s-likes':'read','s-cmp':'cmp','s-postintro':'anat','s-plan':'plan','s-post':'post','s-write':'write','s-reply':'write','s-peer':'peer','s-write-summary':'peer','s-aud':'aud'};
function scrTask(id){var k=SCR_KEY[id];if(!k)return null;for(var a=0;a<PATH.length;a++)for(var b=0;b<PATH[a].tasks.length;b++)if(PATH[a].tasks[b].k===k)return [a,b];return null;}
var SCR_TASK=new Proxy({},{get:function(_,id){return scrTask(id);}});
function flatTasks(){var a=[];PATH.forEach(function(lv,x){lv.tasks.forEach(function(t,y){a.push([x,y]);});});return a;}
function curTaskIdx(id){var m=SCR_TASK[id];if(id==='s-video'&&vdCur){var a=PATH[1].tasks.map(function(t){return t.k;}).indexOf('vid-'+vdCur.id);m=a>=0?[1,a]:null;}if(!m)return -1;var f=flatTasks();for(var i=0;i<f.length;i++)if(f[i][0]===m[0]&&f[i][1]===m[1])return i;return -1;}
var TN_L='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    TN_R='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    TN_H='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>';
function renderTaskNav(id){var nav=document.getElementById('tasknav');if(!nav)return;var i=curTaskIdx(id);document.body.classList.toggle('tasknav-on',i>=0);if(i<0)return;
  var f0=flatTasks(),m=f0[i],t0=PATH[m[0]].tasks[m[1]];S.visit=S.visit||{};if(!S.visit[t0.k]){S.visit[t0.k]=1;save();}
  var f=flatTasks(),p=f[i-1],n=f[i+1],T=function(x){return PATH[x[0]].tasks[x[1]];};
  nav.innerHTML='<button type="button" class="tn-b tn-prev"'+(p?'':' disabled')+' onclick="taskStep(-1)">'+TN_L+'<span><small>上一个 Previous</small><b>'+(p?esc(T(p).n):'—')+'</b></span></button>'
    +'<button type="button" class="tn-home" onclick="backToHub()" aria-label="单元首页 Unit home">'+TN_H+'<small>单元首页</small></button>'
    +'<button type="button" class="tn-b tn-next'+(t0.done()?' tn-ready':'')+'" onclick="taskStep(1)"><span><small>下一个 Next</small><b>'+(n?esc(T(n).n):'学习记录')+'</b></span>'+TN_R+'</button>';
  if(!tdShow||tdShow.id!==id)tdShow={id:id,done:!!t0.done()};renderTaskHead(id,m);}
var TASK_DO={
 's-l1':['先把视频完整看一遍，看完回来点下面的按钮。','Watch the whole video once, then come back and tap the button below.'],
 's-script':['一句一句读：点「下一句」往下读，每段读完做一道小测验。','Read line by line: tap “Next line”; after each part, do a quick check.'],
 's-cards':['练一练这条视频里的生词，练完一轮就可以去下一步。','Practise the words from this video. After one round you can go on.'],
 's-games':['选一个游戏玩一局，玩完点「下一个」。','Pick a game and play one round, then tap “Next”.'],
 's-quiz':['每题选一个答案，不确定可以回去看视频或文字稿。5 题都答完就完成了。','Choose one answer for each question; you can check the video or transcript. You are done when all 5 are answered.'],
 's-staging':['先看这条视频的阶段，再把每个阶段和片段配对，最后点「检查我的答案」。','First read the stages of this video, then match each stage with a clip, then tap “Check my answers”.'],
 's-staging-summary':['看看每个阶段常用的表达，看完点最下面的按钮。','Look at the expressions each stage uses, then tap the button at the bottom.'],
 's-modes':['每条选：是有人说的，屏幕上的字，还是画面里的动作。5 题都做完，点最下面的「下一步」。','For each one, choose: said by someone, text on the screen, or an action in the picture. When all 5 are done, tap “Next” at the bottom.'],
 's-cmp':['三个视频放在一起比：哪些一定有，哪些可以选。最后一题写下你的想法。','Compare the three videos: what every one has, and what is optional. Jot down your thoughts on the last one.'],
 's-choices':['每题选一个答案，看看博主为什么这样拍。最后一题是开放题，可以先写下想法，课上讨论。','Choose an answer for each question about the creator’s choices. The last one is open: jot down your thoughts for class.'],
 's-plan':['写下你的「不同」，选一个方向，定好成功标准。下面的提示写稿和拍视频时用得上。','Write down what makes you different, choose a direction, and set your success criteria. The tips below help when you write and film.'],
 's-aud':['把你发帖前的想法和同学的真实评论对照，再选下次怎么改。','Compare what you hoped for with your classmates’ real comments, then choose what you would change.'],
 's-postintro':['点一点铁蛋笔记的每个部分，看完点「下一步」。','Tap each part of Tiedan’s note, then tap “Next”.'],
 's-post':['按视频的阶段写好字幕稿，检查预览，再提交到班级墙。','Write your script stage by stage, check the preview, then submit it to the class wall.'],
 's-l2':['先读这一轮要找什么，点「开始」，再点 3 条对的弹幕。','Read what to find this round, tap “Start”, then tap 3 matching danmu.'],
 's-likes':['这条评论为什么点赞最多？选好原因，点「确定」。','Why did this comment get the most likes? Choose your reasons, then tap “Confirm”.'],
 's-write':['给铁蛋的<b>视频</b>写一条评论（不是回复别人）。','Write a comment on Tiedan’s <b>video</b> (not a reply to someone).'],
 's-reply':['这次是<b>回复别人</b>：点一条评论下面的「回复」，回那位网友一句。','This time, <b>reply to someone</b>: tap “Reply” under a comment and answer that person.'],
 's-write-summary':['看看网友会怎么回应你的评论，看完点「下一个」。','See how people might respond to your comment, then tap “Next”.'],
 's-peer':['打开班级墙，评论两位同学，再回复一条别人的评论。','Open the class wall, comment on two classmates, and reply to one comment.']
};
function taskMiss(k){
  if(k==='quiz'){var n=Qs.filter(function(_,i){return !(S.qPick&&S.qPick[i]!=null);}).length;return ['还有 '+n+' 题没答',n+' question'+(n>1?'s':'')+' left'];}
  if(k==='stage')return ['还没配对并检查','You haven’t matched and checked yet'];
  if(k==='cmp'){var c2=cmpLeft();return ['还有 '+c2+' 题没选',c2+' left to choose'];}
  if(k==='choices'){var c=ccLeft();return ['还有 '+c+' 题没选',c+' left to choose'];}
  if(k==='plan')return ['还没填完 1–3 题','Questions 1–3 are not finished'];
  if(k==='modes'){var m=MODEQ.length-(S.modeVer===5&&S.modePicks?Object.keys(S.modePicks).length:0);return ['还有 '+m+' 题没选',m+' left to choose'];}
  if(k==='script')return ['还没读完','You haven’t finished reading'];
  return ['这一步还没做完','This step isn’t finished yet'];}
var tdShow=null,tdSkipArm=0;
function renderTaskHead(id,m){var sc=document.getElementById(id);if(!sc)return;var h=sc.querySelector(':scope > .task-head');
  var L=PATH[m[0]],tx=TASK_DO[id];if(!tx){if(h)h.remove();return;}
  if(!h){h=document.createElement('div');h.className='task-head';var c=sc.querySelector(':scope > .chip');if(c)c.after(h);else sc.prepend(h);}
  var dots=L.tasks.map(function(t,j){return '<i class="'+(j===m[1]?'on':(t.done()?'ok':''))+'"></i>';}).join('');
  var tk=L.tasks[m[1]]||{};
  h.innerHTML='<div class="th-step"><span>'+esc(L.t.split(' · ')[0])+(tk.n?' · <b class="th-name">'+esc(tk.n)+'</b>':'')+' · 第 '+(m[1]+1)+' / '+L.tasks.length+' 步<span class="en-x" style="display:inline;margin-left:4px"> Step '+(m[1]+1)+' of '+L.tasks.length+'</span></span><span class="th-dots">'+dots+'</span></div>'
    +'<div class="th-do"><b>要做什么</b>'+tx[0]+'<span class="en-x">'+tx[1]+'</span></div>';}
function taskDoneWatch(){var id=(document.querySelector('.screen.on')||{}).id,i=curTaskIdx(id);if(i<0||!tdShow||tdShow.id!==id)return;
  var f=flatTasks(),m=f[i],t=PATH[m[0]].tasks[m[1]],d=!!t.done(),nx=document.querySelector('#tasknav .tn-next');
  if(nx)nx.classList.toggle('tn-ready',d);
  if(d&&!tdShow.done){tdShow.done=true;var n=f[i+1],nm=n?PATH[n[0]].tasks[n[1]]:null;
    var sdn=0;try{sdn=+localStorage.getItem('navcsm-stepdone')||0;localStorage.setItem('navcsm-stepdone',sdn+1);}catch(e){}
    if(sdn<2)setTimeout(function(){guideSay('happy','这一步完成了！点右下角「下一个'+(nm?'：'+nm.n:'')+'」继续。','This step is done! Tap “Next'+(nm?': '+nm.en:'')+'” at the bottom right.',7000);},900);
    var m2=document.querySelector('#'+id+' > .task-head');if(m2)renderTaskHead(id,m);}}
function taskStep(d){var id=(document.querySelector('.screen.on')||{}).id,i=curTaskIdx(id),f=flatTasks(),j=i+d;
  dmTimers.forEach(function(t){clearTimeout(t);clearInterval(t);});dmTimers=[];
  if(j<0){backToHub();return;}if(j>=f.length){showReport();return;}
  var x=f[j],t=PATH[x[0]].tasks[x[1]];S.visit=S.visit||{};S.visit[t.k]=1;save();setLvBadge(x[0]);t.go();}
// ── GUIDE CHARACTER 奥莉 Ollie ─────────────────────────────────────
var GUIDE_TIPS={
  's-home':['你好，我是奥莉，你的学习小助手。需要提示时点右下角的我；我也会在关键步骤主动提醒。点「继续学习」接着上次，或在下面选课程。','Hi, I\u0027m Ollie, your study buddy. Tap me in the lower-right whenever you need a hint; I\u0027ll also guide you at key steps. Tap “Continue” to pick up where you left off, or choose a lesson below.'],
  's-units':['每个单元学一种帖子。现在开放第 1 单元，更多即将推出！','Each unit learns one type of post. Unit 1 is open now; more are coming soon!'],
  's-hub':['这里是课程首页，可以继续上次的任务，也可以展开课程卡片选择学习内容。','This is the course home. Continue your last task or expand a lesson card to choose what to study.'],
  's-video-hub':['这里是 Unit 1 的精讲视频目录。下方「更多视频」是拓展内容，可以自己学习和练习。点标题旁边的奥莉，她会跟你打个招呼。','This is the guided video list inside Unit 1. More videos below are for independent study and practice. Tap Ollie beside the title to say hello.'],
  's-l1':['先把视频完整看一遍。看完以后，我会给你几个问题，带着问题再看一遍。','First watch the whole video once. After you finish, I\u0027ll give you a few questions; watch it again with the questions.'],
  's-quiz':['先读题目，再选最合适的答案。题目里的生词可以点一下，选项里的词按住就能查意思。','Read the question, then choose the best answer. Tap an unfamiliar word in the question, or press and hold a word in an answer to look it up.'],
  's-staging':['把左边的视频阶段和右边对应的片段连起来；点一个阶段，再点匹配的片段。','Match each video stage on the left with a clip on the right: tap a stage, then its matching clip.'],
  's-staging-summary':['你已经会看挑战类视频的结构了！接下来看看视频里的意思是怎么表达的。','You can already read the structure of a challenge video! Next, let\u0027s see how meaning is shown in the video.'],
  's-modes':['想一想：它是有人说的，屏幕上的字，还是画面里的动作？','Think: is it said by someone, text on the screen, or an action in the picture?'],
  's-l2':['弹幕很快！先看清这一轮要找什么。','The danmu are fast! First see clearly what to find in this round.'],
  's-l1menu':['Lesson 2 有三个任务，想先做哪个都可以。','Lesson 2 has three tasks; you can do whichever first.'],
  's-l2menu':['Lesson 4 的任务可以随便选，做完的会打勾。最后别忘了去班级墙给同学评论！','Lesson 4 tasks can be done in any order; finished ones get a tick. Finally, don\u0027t forget to go to the class wall and comment on classmates!'],
  's-postmenu':['Lesson 3 要你自己当博主：先看一条视频笔记怎么做，再做你自己的。','Lesson 3 asks you to be a creator yourself: first see how a video note is made, then make your own.'],
  's-cmp':['只看一条视频，会以为所有阶段都必须有。比一比三条，就知道哪些可以自己选。','From one video you might think every stage is required. Compare three and you see which ones are your choice.'],
  's-choices':['结构只是开始。想想博主为什么这样拍：跟谁说话、突出什么、用了什么「不同」。','Structure is only the start. Think about why the creator films it this way: whom he talks to, what he highlights, what difference he uses.'],
  's-plan':['你和中国观众有什么不一样？这正是你的视频好看的地方。','What makes you different from Chinese viewers? That is exactly what can make your video work.'],
  's-aud':['评论区会告诉你观众怎么理解你的视频。和你想的一样吗？','The comments show how viewers read your video. Is it what you expected?'],
  's-postintro':['看看铁蛋的视频笔记分成哪几部分，等会儿你的视频笔记也照这个结构写。','See which parts Tiedan\u0027s video note has; later, write your video note in this structure too.'],
  's-post':['先按视频阶段写好字幕稿，再检查预览；准备好后可以提交到班级墙。','Write your subtitle script by video stage, then review the preview. When it is ready, submit it to the class wall.'],
  's-likes':['这条评论为什么点赞最多？可以多选。','Why did this comment get the most likes? You can choose more than one.'],
  's-reply':['点一条评论下的「回复」，写一句就好。','Tap “回复” (Reply) under a comment; one sentence is enough.'],
  's-write':['看完例子，去问卷写评论和回复。','After reading the examples, go to the form and write your comment and reply.'],
  's-write-summary':['恭喜！评论得不得体，最后看网友怎么回应。','Congratulations! Whether a comment fits is in the end decided by how users respond.'],
  's-result':['做得好！休息一下再继续。','Well done! Take a break and then continue.'],
  's-report':['写上名字，截图或存成 PDF 交给老师。','Write your name, take a screenshot or save as PDF, and hand it to the teacher.']
};
var guideTimer=null,guideSeen=(function(){try{return JSON.parse(localStorage.getItem('navcsm-guide')||'{}');}catch(e){return {};}})(),guideCur='s-hub',guideLastHit=0;

var DOG_HTML='<span class="dg" aria-hidden="true"><i class="dg-tl" style="background-image:var(--dg-tail)"></i><i class="dg-b" style="background-image:var(--dg-body)"></i><i class="dg-b dg-sc" style="background-image:var(--dg-scarfb)"></i><span class="dg-h"><i style="background-image:var(--dg-head)"></i><i class="dg-lid" style="background-image:var(--dg-lids)"></i><i class="dg-hp" style="background-image:var(--dg-happy)"></i><i class="dg-m" style="background-image:var(--dg-mouth)"></i><b class="dg-st"></b><b class="dg-st"></b><b class="dg-st"></b><b class="dg-st"></b><b class="dg-toy"></b></span><i class="dg-b dg-sc" style="background-image:var(--dg-scarf)"></i><span class="dg-z"><b>Z</b><b>z</b><b>z</b></span></span>';
function ollieAct(el,act,ms){if(!el)return;if(typeof el==='string')el=document.querySelector(el);if(!el)return;var d=el.classList.contains('dg')?el:el.querySelector('.dg');if(!d)return;
  if(act===d._last&&Date.now()-(d._lt||0)<500)return;d._last=act;d._lt=Date.now();if(act==='toy'){d.style.setProperty('--ol-ball','var(--ol-ballA)');}d.classList.remove('talk','shake','nod','happy','tilt','sad','look','lookR','sleep','yay','toy');void d.offsetWidth;d.classList.add(act);clearTimeout(d._rt);if(act==='toy')d._rt=setTimeout(function(){olRoll(d);},1380);clearTimeout(d._t);
  d._t=setTimeout(function(){d.classList.remove(act);},ms||({talk:2000,tilt:1700,sad:2200,yay:1300,toy:1600}[act]||1000));}

function olSay(d,cn,en){var old=document.getElementById('ol-say');if(old)old.remove();var r=d.getBoundingClientRect(),b=document.createElement('div');b.id='ol-say';b.className='ol-say';b.setAttribute('role','status');
  b.innerHTML=esc(cn)+'<span>'+esc(en)+'</span>';document.body.appendChild(b);var w=b.offsetWidth;b.style.left=Math.max(8,Math.min(window.innerWidth-w-8,r.left+r.width/2-w+24))+'px';b.style.top=Math.max(8,r.top-b.offsetHeight-6)+'px';
  requestAnimationFrame(function(){b.classList.add('in');});ollieAct(d,'talk',1600);setTimeout(function(){b.classList.remove('in');setTimeout(function(){b.remove();},300);},2600);}
function olRoll(d){if(!FX_OK)return;var b=d.querySelector('b.dg-toy');if(!b)return;var r=b.getBoundingClientRect();if(!r.width)return;
  var dr=d.getBoundingClientRect(),sz=Math.max(24,r.width*1.3),x0=r.left+r.width/2-sz/2,y0=r.top+r.height/2-sz/2,ground=dr.bottom-sz*.95,dx=-Math.min(200,Math.max(60,dr.left-24)),turns=dx/(Math.PI*sz)*360;
  var e=document.createElement('div');e.className='ol-ball';e.setAttribute('role','button');e.setAttribute('aria-label','奥莉的小球 Ollie\u0027s ball');
  e.style.cssText='left:'+x0+'px;top:'+y0+'px;width:'+sz+'px;height:'+sz+'px;background-image:'+getComputedStyle(d).getPropertyValue('--ol-ball').trim().replace(/^var\((--[\w-]+)\)$/,function(m,v){return getComputedStyle(document.documentElement).getPropertyValue(v);});
  document.body.appendChild(e);var fy=ground-y0;olSay(d,'送你球球，加油！','I\u0027m giving you a ball. Keep it up!');
  var an=e.animate([{transform:'translate(0,0) rotate(0)'},{transform:'translate('+dx*.06+'px,'+fy+'px) rotate('+turns*.06+'deg)',offset:.22},{transform:'translate('+dx*.16+'px,'+(fy-sz*.7)+'px) rotate('+turns*.16+'deg)',offset:.34},{transform:'translate('+dx*.26+'px,'+fy+'px) rotate('+turns*.26+'deg)',offset:.46},{transform:'translate('+dx*.34+'px,'+(fy-sz*.22)+'px) rotate('+turns*.34+'deg)',offset:.53},{transform:'translate('+dx*.42+'px,'+fy+'px) rotate('+turns*.42+'deg)',offset:.6},{transform:'translate('+dx+'px,'+fy+'px) rotate('+turns+'deg)'}],{duration:1500,easing:'cubic-bezier(.25,.6,.4,1)',fill:'forwards'});
  var gone=false;function bye(){if(gone)return;gone=true;e.style.transition='opacity .4s';e.style.opacity='0';setTimeout(function(){e.remove();},450);}
  e.addEventListener('click',function(ev){ev.stopPropagation();e.animate([{transform:'translate('+dx+'px,'+fy+'px) rotate('+turns+'deg) scale(1)'},{transform:'translate('+dx+'px,'+(fy-sz)+'px) rotate('+turns+'deg) scale(1.25)'},{transform:'translate('+dx+'px,'+fy+'px) rotate('+turns+'deg) scale(.6)',opacity:0}],{duration:450,fill:'forwards'});gone=true;setTimeout(function(){e.remove();},460);ollie('yay');});
  setTimeout(bye,5000);}
function ollie(act,ms){ollieAct('#guide-av',act,ms);}
document.addEventListener('click',function(e){var d=e.target.closest&&e.target.closest('.dg');if(d&&!d.closest('#guide-av'))ollieAct(d,'happy');});

// ── 奥莉 poses & scarf colours ──
// 围巾颜色 = 当前课的颜色: L1 赭橙 / L2 青 / L3 红 / L4 草绿; 今日目标完成 = 金色
var OL_SC=['','','',''];
function olScarf(el,cls){if(!el)return;var d=el.classList&&el.classList.contains('dg')?el:el.querySelector&&el.querySelector('.dg');if(!d)return;
  ['sc-ember','sc-teal','sc-sage','sc-gold','sc-blue','sc-pink'].forEach(function(c){d.classList.remove(c);});if(cls)d.classList.add(cls);}
function olGold(){return false;}
function olGuideScarf(){var id=(document.querySelector('.screen.on')||{}).id,t=(typeof SCR_TASK!=='undefined')&&SCR_TASK[id];
  olScarf(document.getElementById('guide-av'),olGold()?'sc-gold':(t?OL_SC[t[0]]:''));}
function olPeek(root){(root||document).querySelectorAll('.screen.on .ol-peek:not(.up)').forEach(function(p,i){setTimeout(function(){p.classList.add('up');var d=p.querySelector('.dg');if(d)setTimeout(function(){ollieAct(d,Math.random()<.5?'look':'tilt',1800);},700);},500+i*400);});}
var olPeekSeed=Math.floor(Math.random()*20),olPeekDog=('0'+(olPeekSeed+1)).slice(-2);function olPeekSrc(){return './dog-variants/'+(olPeekDog==='08'?'dog-08-clean.webp':('dog-'+olPeekDog+'.webp'));}
// Peeking dogs on cards are switched off to keep pages calm; Ollie in the corner stays.
var OL_PEEK_ON=false;
function olPeekHtml(){if(!OL_PEEK_ON)return '';return '<span class="ol-peek up" aria-hidden="true"><img class="dog-variant" src="'+olPeekSrc()+'" alt=""></span>'; }
function olPeekButtonHtml(){if(!OL_PEEK_ON)return '';return '<button type="button" class="ol-peek ol-peek-btn up" onclick="playPeekDog(this)" aria-label="和奥莉玩一下 Play with Ollie"><img class="dog-variant" src="'+olPeekSrc()+'" alt=""></button>'; }
function playPeekDog(btn){if(!btn||btn.classList.contains('play'))return;btn.classList.remove('play');void btn.offsetWidth;btn.classList.add('play');clearTimeout(btn._peekTimer);btn._peekTimer=setTimeout(function(){btn.classList.remove('play');},1150)}
// idle → 打盹 (night: sooner)
var olIdleT=null,olAsleep=false;
function olWake(){if(olAsleep){olAsleep=false;var d=document.querySelector('#guide-av .dg');if(d){d.classList.remove('sleep');ollieAct(d,'nod');}}
  clearTimeout(olIdleT);var h=new Date().getHours(),night=h>=23||h<6;olIdleT=setTimeout(olSleep,night?20000:60000);}
function olSleep(){var d=document.querySelector('#guide-av .dg');if(!d||document.body.classList.contains('fb-on'))return;olAsleep=true;d.classList.remove('talk','shake','nod','happy','tilt','look','lookR');d.classList.add('sleep');
  var h=new Date().getHours();if((h>=23||h<6)&&!olNightSaid){olNightSaid=true;guideSay('normal','好晚了，奥莉困了……早点休息吧！','It\u0027s so late, Ollie is sleepy… Go to bed early!',6000);d.classList.add('sleep');}}
var olNightSaid=false;
['pointerdown','keydown','scroll'].forEach(function(ev){window.addEventListener(ev,olWake,{passive:true});});
function olEmpty(cn,en){guideSay('normal',cn,en,5000);var d=document.querySelector('#guide-av .dg');if(d){setTimeout(function(){d.classList.add('sleep');olAsleep=true;},2100);}}
function guideSay(mood,cn,en,ms){
  olAsleep=false;var _gd=document.querySelector("#guide-av .dg");if(_gd)_gd.classList.remove("sleep");olGuideScarf();
  ollie(mood==="happy"?"happy":mood==="oops"?"shake":mood==="think"?"tilt":"talk");
  if(mood==='happy')setTimeout(confettiFromGuide,80);
  var g=document.getElementById('guide');if(!g)return;
  g.setAttribute('data-mood',mood||'normal');
  g.classList.remove('bounce');void g.offsetWidth;g.classList.add('bounce');
  var t=document.getElementById('guide-text');
  t.textContent=cn;t.setAttribute('data-en',en);addEnToggles(t.parentNode);scheduleWrap();
  var av=document.getElementById('guide-av');if(av&&FX_OK){av.classList.remove('g-jump','g-shake');void av.offsetWidth;if(mood==='happy')av.classList.add('g-jump');else if(mood==='oops')av.classList.add('g-shake');}
  var b=document.getElementById('guide-bubble');b.hidden=false;
  document.getElementById('guide-av').setAttribute('aria-expanded','true');
  clearTimeout(guideTimer);
  if(ms)guideTimer=setTimeout(guideHide,ms);
}
function guideHide(){
  clearTimeout(guideTimer);
  var gb=document.getElementById('guide-bubble');gb.hidden=true;gb.classList.remove('ol-tap');
  document.getElementById('guide-av').setAttribute('aria-expanded','false');
}

// ── Boxed tips are spoken by Ollie: they appear on their own, one after another; the learner can skip. ──
var OL_TIP_SEL='.ins,.login-note,.reply-tip,.rich-tip,.lock-note';
var OL_TIP_KEEP='#stage-insight,#dm-round-insight,#dm-final-insight,#comment-insight,#r-insight';
var olTipQ=[],olTipT=null,olTipCur=null,olTipDone=(function(){try{return JSON.parse(localStorage.getItem('navcsm-oltips')||'{}');}catch(e){return {};}})();
function olTipText(box){var c=box.cloneNode(true),lnEn=c.querySelector('.ln-en'),en0=lnEn?lnEn.textContent.trim():'';if(lnEn)lnEn.remove();c.querySelectorAll('.en-tog,.en-txt,.en-x,.en-auto,.dim-en,.en-ins,svg').forEach(function(x){x.remove();});
  var lb=c.querySelector('.inslbl'),t='';if(lb){t=lb.textContent.trim().replace(/\s+[A-Za-z].*$/,'')+'：';lb.remove();}
  t+=c.textContent.replace(/\s+/g,' ').trim();var en=en0||box.getAttribute('data-en')||'';box.querySelectorAll('[data-en]').forEach(function(x){if(!en)en=x.getAttribute('data-en');});
  return {cn:t,en:en};}
function olTipKey(t){var h=0;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return 'k'+h;}
function olTipScan(){var sc=document.querySelector('.screen.on');if(!sc)return;var found=[];
  sc.querySelectorAll(OL_TIP_SEL).forEach(function(b){if(b.classList.contains('ol-tip-hide')||b.closest('.ol-tip-hide'))return;if(b.querySelector(OL_TIP_KEEP)||b.querySelector('.inslbl')&&/真实评论/.test(b.querySelector('.inslbl').textContent))return;
    if(!b.offsetParent)return;var tt=olTipText(b);if(!tt.cn||tt.cn.length<4)return;b.classList.add('ol-tip-hide');b._olt=tt;
    var k=olTipKey(tt.cn);if(!olTipDone[k])found.push({k:k,cn:tt.cn,en:tt.en});});
  if(found.length){olTipQ=olTipQ.concat(found);olDot(true);if(!olTipCur&&!olTipPend){var bb=document.getElementById('guide-bubble'),busy=bb&&!bb.hidden;olTipPend=setTimeout(function(){olTipPend=null;if(!olTipCur)olTipNext(true);},busy?5000:700);}}}
var olTipPend=null;
function olTipNext(auto){clearTimeout(olTipT);var b=document.getElementById('guide-bubble');
  if(!olTipQ.length){olTipCur=null;olDot(false);if(b)b.classList.remove('ol-q');return;}
  var t=olTipQ.shift();if(!olTipQ.length)olDot(false);
  if(auto){olTipCur=null;olTipDone[t.k]=1;try{localStorage.setItem('navcsm-oltips',JSON.stringify(olTipDone));}catch(e){}   // first tip pops alone and fades; the rest wait for a tap
    if(b)b.classList.remove('ol-q');guideSay('normal',t.cn,t.en,Math.max(6000,2500+t.cn.length*160));return;}olTipCur=t;olTipDone[t.k]=1;try{localStorage.setItem('navcsm-oltips',JSON.stringify(olTipDone));}catch(e){}
  guideSay('normal',t.cn,t.en);if(b)b.classList.add('ol-q');var c=document.getElementById('ol-count');if(c)c.textContent=olTipQ.length?'还有 '+olTipQ.length+' 条':'';
  olTipT=setTimeout(function(){if(olTipQ.length)olTipNext();else{olTipCur=null;if(b)b.classList.remove('ol-q');guideTimer=setTimeout(guideHide,4000);}},Math.max(4500,1800+t.cn.length*160));}
function olTipSkip(){clearTimeout(olTipT);clearTimeout(olTipPend);olTipPend=null;olTipQ=[];olTipCur=null;var b=document.getElementById('guide-bubble');if(b)b.classList.remove('ol-q');guideHide();}
// tapping Ollie replays the tips of this page
function olTipsHere(){var sc=document.querySelector('.screen.on');if(!sc)return [];var out=[];sc.querySelectorAll('.ol-tip-hide').forEach(function(b){if(b._olt&&(b.offsetParent!==null||b.parentElement&&b.parentElement.offsetParent!==null))out.push({k:olTipKey(b._olt.cn),cn:b._olt.cn,en:b._olt.en});});return out;}
var olTipScanT=null;function olTipScanSoon(){clearTimeout(olTipScanT);olTipScanT=setTimeout(olTipScan,250);}
function olDot(on){var a=document.getElementById('guide-av');if(a)a.classList.toggle('ol-has',!!on);}
function guideToggle(){
  var gb=document.getElementById('guide-bubble');if(!gb.hidden){olTipSkip();return;}
  gb.classList.add('ol-tap');   // opened by a tap: also offer the chat button
  if(GUIDE_TIPS[guideCur]&&!guideSeen[guideCur]){guideSeen[guideCur]=true;try{localStorage.setItem('navcsm-guide',JSON.stringify(guideSeen));}catch(e){}olDot(false);
    guideSay('normal',GUIDE_TIPS[guideCur][0],GUIDE_TIPS[guideCur][1]);return;}
  var here=olTipsHere();if(here.length){olTipQ=here;olTipNext();return;}
  var tip=GUIDE_TIPS[guideCur]||['需要提示时随时问我。我会按当前页面帮你；也可以看看屏幕上的按钮继续。','Tap me whenever you need a hint. I\u0027ll help with the current screen; you can also follow the buttons you see.'];
  guideSay('think',tip[0],tip[1]);
}
function guideScreen(id){
  guideCur=id;olTipQ=[];clearTimeout(olTipT);clearTimeout(olTipPend);olTipPend=null;olTipCur=null;setTimeout(olTipScan,900);
  document.getElementById('guide').setAttribute('data-mood','normal');
  var intro=false;if(id==='s-home'){try{intro=localStorage.getItem('navcsm-ollie-intro')!=='2';if(intro)localStorage.setItem('navcsm-ollie-intro','2');}catch(e){intro=!guideSeen[id];}}
  olDot(false);
  if((guideSeen[id]&&!intro)||!GUIDE_TIPS[id]){guideHide();return;}
  guideHide();olDot(true);   // page tips never pop up by themselves (the first-visit tour already says hello): a dot on Ollie, the tip opens when tapped
}
document.getElementById('guide-bubble').addEventListener('click',function(){clearTimeout(guideTimer);});


// ── COURSES: in-depth videos 2 and 3 reuse the Lesson 1–2 screens with their own data ──
var COURSE=1,CUR=null,KP='',MAIN_SP='铁蛋',COURSE_T=['我的新形象有没有很惊艳','铁蛋儿 Tyler'],C1=null,PATH_FULL=null;
var CF=['ccPick','ccNote','cardRound','rdPage','rdDone','visit','gamesDone','scriptSeen','cardsDone','cardKnown','stageVer','qPick','qIdx','qDraft','pg','stageMatch','modePicks','modeVer','qScore','qResults','quizDone','videoSeen','watchStep','stageCorrect','l1Done'];
var CF_DEF={qIdx:0,qScore:0,qDraft:[],qResults:[],quizDone:false,stageCorrect:null,l1Done:false};
var STG_COL={'打招呼':['#F1ECE8','#776151','#5E4D41'],'动机':['#E5EEE2','#436139','#364D2E'],'挑战设定':['#F8ECE1','#8B5221','#6E411A'],'准备':['#F7F0EA','#B0512C','#924324'],'挑战过程':['#E8F0F1','#395C61','#304E53'],'结果':['#F6EEE8','#81535E','#6B454E'],'预告':['#EEEAF3','#5E4F7A','#4A3E61'],'结尾':['#EAF1EE','#3E6B5A','#30554A']};
var NUMS='①②③④⑤⑥⑦⑧';
function courseInit(){
  PATH_FULL=PATH.slice();
  C1={SCRIPT:SCRIPT,L1_WORDS:L1_WORDS,L1_PATS:L1_PATS,RD_PAGES:RD_PAGES,RD_AV:RD_AV,RD_SPE:RD_SPE,stageData:stageData,stageColors:stageColors,Qs:Qs,MODEQ:MODEQ,VIDEO_URL:VIDEO_URL,
    html:{xhs:document.getElementById('xhs-q').textContent,wq:document.getElementById('watch-q').innerHTML,card:document.getElementById('watch-card3').innerHTML,intro:document.getElementById('stage-intro').innerHTML,
      sst:document.getElementById('ss-title').innerHTML,ssl:document.getElementById('ss-list').innerHTML,ssw:document.getElementById('ss-whole').innerHTML,ssc:document.getElementById('ss-core').innerHTML,ssce:document.getElementById('ss-core').getAttribute('data-en')}};
  var n=S.course||1;if(n!==1&&COURSES[n]){COURSE=n;applyCourseData(n);}else{S.course=1;}
  if(/[?&]course=1\b/.test(location.search)&&COURSE!==1){try{switchCourse(1);}catch(e){showErr(e);}}
}
function courseQs(c){return c.qs.map(function(q){return {tag:q.tag,cn:q.cn,en:q.en,opts:q.opts.map(function(o,i){var r={cn:'ABCD'.charAt(i)+'. '+o[0],en:o[1]};if(o[2])r.correct=true;return r;}),fb:{ok:q.ok,no:q.no,en_ok:q.en_ok,en_no:q.en_no}};});}
function applyCourseData(n){
  var e=function(x){return document.getElementById(x);};
  if(n===1){var o=C1;SCRIPT=o.SCRIPT;L1_WORDS=o.L1_WORDS;L1_PATS=o.L1_PATS;RD_PAGES=o.RD_PAGES;RD_AV=o.RD_AV;RD_SPE=o.RD_SPE;stageData=o.stageData;stageColors=o.stageColors;Qs=o.Qs;MODEQ=o.MODEQ;VIDEO_URL=o.VIDEO_URL;
    KP='';MAIN_SP='铁蛋';CUR=null;COURSE_T=['我的新形象有没有很惊艳','铁蛋儿 Tyler'];PATH=coursePath(1);UNIT_MODE=false;
    e('xhs-q').textContent=o.html.xhs;e('watch-q').innerHTML=o.html.wq;e('watch-card3').innerHTML=o.html.card;e('stage-intro').innerHTML=o.html.intro;
    e('ss-title').innerHTML=o.html.sst;e('ss-list').innerHTML=o.html.ssl;e('ss-whole').innerHTML=o.html.ssw;e('ss-core').innerHTML=o.html.ssc;e('ss-core').setAttribute('data-en',o.html.ssce);e('ss-spoken').hidden=false;}
  else{var c=COURSES[n];CUR=c;SCRIPT=c.script;L1_WORDS=c.words;L1_PATS=c.pats;RD_PAGES=c.pages;RD_AV=c.av;RD_SPE=c.spe;MAIN_SP=c.mainSp;VIDEO_URL=c.url;KP='c'+n;COURSE_T=[c.title,c.creator];
    stageData=c.stages.map(function(x){var y=Object.assign({},x);if(x.rep)y.tag='可重复<span class="en-x"> can repeat</span>';return y;});
    stageColors=c.stages.map(function(x,i){var k=STG_COL[x.label]||STG_COL['动机'];return {bg:k[0],border:k[1],text:k[2],stroke:k[1],num:NUMS.charAt(i)};});
    Qs=courseQs(c);MODEQ=c.modeq;PATH=coursePath(n);UNIT_MODE=false;
    e('xhs-q').textContent=c.xhsq;
    e('watch-q').innerHTML=c.watchQ.map(function(q){return '<li data-en="'+escAttr(q[1])+'">'+esc(q[0])+'</li>';}).join('');
    var cols=['#436139','#8B5221','#B0512C','#395C61','#81535E'];
    e('watch-card3').innerHTML='<div class="sec-title">'+esc(c.card[0])+'</div><div class="sec-sub">'+esc(c.card[1])+' <span style="font-size:11px;color:#987C67;font-weight:400">· '+esc(c.card[2])+'</span></div><div class="video-summary"><div style="color:#776151;font-size:12px;margin-bottom:10px;text-transform:uppercase;letter-spacing:.5px">视频简介（如无法访问链接）<span style="margin-left:4px;font-size:11px;opacity:.6">Video summary</span></div>'
      +c.summary.map(function(x,i){return '<div'+(i?' style="margin-top:8px"':'')+'><span style="color:'+cols[i%5]+';font-weight:500">'+esc(x[0])+'：</span> '+esc(x[1])+'<br><span class="en-auto" style="color:#776151;font-size:11px">'+esc(x[2])+'</span></div>';}).join('')+'</div>';
    var flow=c.stages.map(function(x,i){return '<span style="color:'+stageColors[i].border+';font-weight:600">'+NUMS.charAt(i)+' '+esc(x.label)+'</span>'+(x.rep?' ×N':'');}).join(' → ');
    var flowEn=c.stages.map(function(x,i){return NUMS.charAt(i)+' '+x.label_en+(x.rep?' ×N':'');}).join(' → ');
    e('stage-intro').innerHTML='<div class="sec-title" style="color:#395C61">'+esc(c.stageIntro[0])+'</div><div class="sec-sub" style="color:#395C61" data-en="'+escAttr('This video is divided into these stages: '+flowEn+'. ×N = can repeat')+'">这条视频分成这些阶段：<br>'+flow+'<br><span style="font-size:12px;opacity:.85">×N = 可以重复</span></div>';
    e('ss-title').innerHTML='你学会了这条视频的结构';
    e('ss-list').innerHTML=c.stages.map(function(x,i){var ex=c.sumEx[x.id]||['',''];return '<div class="sum-st" style="background:'+stageColors[i].bg+'"><b style="color:'+stageColors[i].border+'">'+NUMS.charAt(i)+' '+esc(x.label)+'</b> <span class="sum-en">'+esc(x.label_en)+'</span>'+(x.rep?' <span class="match-tag">可重复<span class="en-x"> can repeat</span></span>':'')+'<div class="sum-ex" data-en="'+escAttr(ex[1])+'">'+esc(ex[0])+'</div></div>';}).join('');
    e('ss-whole').innerHTML='<div class="inslbl">整条视频 The whole video</div><div class="instxt" data-en="'+escAttr(c.whole[1])+'">'+c.whole[0]+'</div>';
    e('ss-core').innerHTML='每条挑战视频都有三步：<b>挑战什么</b>、<b>怎么试</b>、<b>结果怎样</b>。其他阶段可以有，也可以没有，位置也可以变。';
    e('ss-core').setAttribute('data-en','Every challenge video has three steps: what the challenge is, how they try it, and how it turns out. Other stages are optional, and their position can change.');
    e('ss-spoken').hidden=true;}
  var vb=e('video-link-btn');if(vb)vb.href=VIDEO_URL;var ql=e('quiz-video-link');if(ql)ql.href=VIDEO_URL;
  rdPicked={};matchState={};
}
function switchCourse(n){if(n===COURSE||(n!==1&&!COURSES[n]))return;
  S.cv=S.cv||{};var o={};CF.forEach(function(k){o[k]=S[k];});S.cv[COURSE]=o;
  var t=S.cv[n]||{};CF.forEach(function(k){S[k]=Object.prototype.hasOwnProperty.call(t,k)?t[k]:(CF_DEF.hasOwnProperty(k)?JSON.parse(JSON.stringify(CF_DEF[k])):undefined);});
  COURSE=n;S.course=n;applyCourseData(n);S.l1Done=l1Complete();save();}

// ── INIT ──────────────────────────────────────────────────────
load();prSrsMigrate();courseInit();
S.unlocked=[0,1,2,3];S.l1Done=l1Complete();
if(TEACHER){unlock(0);unlock(1);unlock(2);unlock(3);document.getElementById('teacher-panel').style.display='block';}
document.getElementById('comment-input').addEventListener('input',function(){S.comment=this.value;save();});
window.addEventListener('resize',function(){if(document.getElementById('s-staging').classList.contains('on'))drawLines();});
applyGloss();setDmSpeed(dmSpeed);setSoundBtn();
renderHub();renderHome();updateFans();
addEnToggles(document);
var moPend=false,MO_G=null;
function moWork(){moPend=false;addEnToggles(document);enMarkSoon();splitEn(document.querySelector('.g'));scheduleWrap();try{MO_G.takeRecords();}catch(e){}}
MO_G=new MutationObserver(function(){if(moPend)return;moPend=true;requestAnimationFrame(moWork);});
MO_G.observe(document.querySelector('.g'),{childList:true,subtree:true});
setLookup(lookupOn);setShowEn(showEn);updateVoiceButtons();updateTabbar((document.querySelector('.screen.on')||{}).id);enMark(document.body);new MutationObserver(enMarkSoon).observe(document.body,{childList:true,subtree:true});maybeTour('s-home');
homeStartLabel();setTimeout(function(){var active=document.querySelector('.screen.on');if(active&&active.id==='s-home'&&document.getElementById('guide-bubble').hidden)guideScreen('s-home');},600);olWake();olGuideScarf();setTimeout(olPeek,800);
setInterval(function(){if(document.hidden||!FX_OK)return;var r=Math.random();var c=document.querySelector('.screen.on .hb-dog');if(c&&r<.5)ollieAct(c,r<.2?'nod':r<.35?'look':'tilt',1800);else if(r>.75)ollie(r>.9?'tilt':'nod');},7000);
